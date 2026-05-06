#!/usr/bin/env node
/**
 * Builds index.ts barrel files for each combined-apps module so that
 * @tutao/<module> exports exactly the symbols that other modules actually import.
 *
 * Strategy
 * --------
 * 1. Scan all combined-apps module .ts files for imports like
 *      import { A, type B } from "@tutao/module/subpath"
 *      import Default from "@tutao/module/subpath"
 *      import * as NS from "@tutao/module/subpath"   ← namespace: kept as explicit alias
 * 2. Group by (moduleAlias, sourceFile) → collected symbols
 * 3. Write explicit "export { A }" / "export type { B }" / "export { default as D }"
 *    lines into the module's index.ts — avoiding export * which causes TS2308 conflicts
 *
 * Namespace star imports ("import * as X from ...") are NOT converted — they depend
 * on specific sub-module aliases and are left unchanged.
 *
 * Run from the repo root:
 *   node buildSrc/buildModuleBarrels.mjs [--dry-run]
 */

import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, "..")
const SRC_DIR = path.join(ROOT_DIR, "src")
const DRY_RUN = process.argv.includes("--dry-run")

const COMBINED_APPS_MODULES = new Set([
	"common",
	"common-min",
	"boot",
	"main",
	"worker",
	"worker-lazy",
	"worker-search",
	"pdf",
	"linkify",
	"gui-base",
	"mail-editor",
	"mail-view",
	"mail-settings",
	"sanitizer",
	"date",
	"date-gui",
	"login",
	"signup",
	"settings",
	"sharing",
	"ui-extra",
	"search",
	"setup-wizard",
	"native-main",
	"desktop",
	"pow-worker",
	"contacts",
	"spam-classifier",
	"translations",
	"calendar-view",
	"calendar-settings",
	"drive",
])

// Sub-module aliases that already exist in tsconfig_common.json as specific paths.
// Imports to these are NOT barelled — they keep their own alias.
const KNOWN_SUBMODULE_ALIASES = new Set([
	"@tutao/rest-client/error",
	"@tutao/rest-client/types",
	"@tutao/crypto/error",
	"@tutao/local-store/types",
	"@tutao/mimimi/types",
	"@tutao/native-bridge/common",
	"@tutao/native-bridge/worker",
	"@tutao/native-bridge/main",
	"@tutao/native-bridge/shared",
])

const NATIVE_BRIDGE_SUBPKGS = new Set(["common", "worker", "main", "shared"])

/** Returns { moduleAlias, srcDir, subpath } or null for root/namespace imports. */
function parseDeepImport(specifier) {
	if (!specifier.startsWith("@tutao/")) return null
	if (KNOWN_SUBMODULE_ALIASES.has(specifier)) return null

	const withoutPrefix = specifier.slice("@tutao/".length)
	const slash = withoutPrefix.indexOf("/")
	if (slash === -1) return null // root alias

	const first = withoutPrefix.slice(0, slash)
	const rest = withoutPrefix.slice(slash + 1)

	if (first === "native-bridge") {
		const slash2 = rest.indexOf("/")
		if (slash2 === -1) return null // @tutao/native-bridge/common — already a root
		const subpkg = rest.slice(0, slash2)
		if (!NATIVE_BRIDGE_SUBPKGS.has(subpkg)) return null
		const file = stripJs(rest.slice(slash2 + 1))
		return { moduleAlias: `@tutao/native-bridge/${subpkg}`, srcDir: path.join(SRC_DIR, "native-bridge", subpkg), subpath: file }
	}

	const subpath = stripJs(rest)
	return { moduleAlias: `@tutao/${first}`, srcDir: path.join(SRC_DIR, first), subpath }
}

function stripJs(p) {
	return p.endsWith(".js") ? p.slice(0, -3) : p
}

function getAllTsFiles(dir) {
	const files = []
	function walk(d) {
		for (const e of fs.readdirSync(d, { withFileTypes: true })) {
			const full = path.join(d, e.name)
			if (e.isDirectory()) walk(full)
			else if (e.isFile() && (e.name.endsWith(".ts") || e.name.endsWith(".tsx"))) files.push(full)
		}
	}
	walk(dir)
	return files
}

// ─── Data structures ────────────────────────────────────────────────────────

// moduleAlias → Map<subpath, { named: Set<string>, types: Set<string>, defaultAs: string|null }>
const barrelNeeds = new Map()

function ensureEntry(alias, subpath) {
	if (!barrelNeeds.has(alias)) barrelNeeds.set(alias, new Map())
	const m = barrelNeeds.get(alias)
	if (!m.has(subpath)) m.set(subpath, { named: new Set(), types: new Set(), defaultAs: null })
	return m.get(subpath)
}

// ─── Phase 1: parse all import statements ───────────────────────────────────

/**
 * Parse one import clause and add to barrelNeeds.
 * Handles:
 *   import { A, type B, C as D } from "specifier"
 *   import DefaultName from "specifier"
 *   import DefaultName, { A } from "specifier"
 *   import * as NS from "specifier"          ← skip (namespace)
 *   export { A, type B } from "specifier"    ← treat same as import
 */
function recordImport(clause, specifier) {
	const parsed = parseDeepImport(specifier)
	if (!parsed) return

	const { moduleAlias, subpath } = parsed
	const entry = ensureEntry(moduleAlias, subpath)

	// Namespace import: skip — these keep the specific alias
	if (/^\s*\*\s+as\s+\w/.test(clause)) return

	// Default import (possibly combined with named): "DefaultName" or "DefaultName , { ... }"
	const defaultMatch = clause.match(/^\s*([A-Za-z_$][A-Za-z0-9_$]*)(\s*,\s*\{|$|\s*$)/)
	if (defaultMatch && !clause.trimStart().startsWith("{") && !clause.trimStart().startsWith("*")) {
		const defName = defaultMatch[1].trim()
		// Only treat as default import if it doesn't look like a named import block
		if (!clause.includes("{")) {
			entry.defaultAs = defName
			return
		}
		entry.defaultAs = defName
		// fall through to parse the { ... } part too
	}

	// Named imports / re-exports: { A, type B, C as D }
	const braceMatch = clause.match(/\{([^}]*)\}/)
	if (!braceMatch) return
	const items = braceMatch[1].split(",").map((s) => s.trim()).filter(Boolean)
	for (const item of items) {
		if (!item) continue
		const isType = item.startsWith("type ")
		const nameRaw = isType ? item.slice(5).trim() : item
		// Strip aliasing: "X as Y" → X
		const name = nameRaw.split(/\s+as\s+/)[0].trim()
		if (!name) continue
		if (isType) entry.types.add(name)
		else entry.named.add(name)
	}
}

function scanFile(filePath) {
	const content = fs.readFileSync(filePath, "utf8")

	// Match: import <clause> from "<specifier>"
	// and:   export <clause> from "<specifier>"
	const RE = /(?:^|;|\n)\s*(?:import|export)\s+((?:type\s+)?(?:\*[^"]*?|[^"]*?))\s+from\s+"(@tutao\/[^"]+)"/gm
	for (const [, clause, specifier] of content.matchAll(RE)) {
		recordImport(clause, specifier)
	}
}

for (const mod of COMBINED_APPS_MODULES) {
	const dir = path.join(SRC_DIR, mod)
	if (!fs.existsSync(dir)) continue
	for (const f of getAllTsFiles(dir)) scanFile(f)
}
for (const e of fs.readdirSync(SRC_DIR, { withFileTypes: true })) {
	if (e.isFile() && e.name.endsWith(".ts")) scanFile(path.join(SRC_DIR, e.name))
}

// ─── Phase 2: write index.ts barrel files ───────────────────────────────────

for (const [moduleAlias, subpathMap] of [...barrelNeeds.entries()].sort()) {
	const parsed0 = parseDeepImport(`${moduleAlias}/placeholder`)
	if (!parsed0) continue
	const { srcDir } = parsed0
	if (!fs.existsSync(srcDir)) { console.warn(`[warn] not found: ${srcDir}`); continue }

	const indexPath = path.join(srcDir, "index.ts")
	const existing = fs.existsSync(indexPath) ? fs.readFileSync(indexPath, "utf8") : ""

	// Lines we will add (not already present)
	const toAdd = []

	for (const [subpath, { named, types, defaultAs }] of [...subpathMap.entries()].sort()) {
		// Build the explicit export lines
		const lines = []

		if (defaultAs) {
			const line = `export { default as ${defaultAs} } from "./${subpath}"`
			if (!existing.includes(line)) lines.push(line)
		}

		// Named symbols — emit as plain export (not type-only) so they work for both
		// value and type consumers. TypeScript handles this correctly for isolatedModules.
		const allNamed = [...new Set([...named, ...types])].sort()
		if (allNamed.length > 0) {
			const line = `export { ${allNamed.join(", ")} } from "./${subpath}"`
			if (!existing.includes(`from "./${subpath}"`)) lines.push(line)
		}

		toAdd.push(...lines)
	}

	if (toAdd.length === 0) {
		// nothing to add — but if existing has export *, warn about potential conflicts
		continue
	}

	const newContent = existing ? `${existing.trimEnd()}\n${toAdd.join("\n")}\n` : `${toAdd.join("\n")}\n`
	const rel = path.relative(ROOT_DIR, indexPath)
	if (DRY_RUN) {
		console.log(`[dry-run] would update ${rel} (+${toAdd.length} lines)`)
		toAdd.forEach((l) => console.log("  " + l))
	} else {
		fs.writeFileSync(indexPath, newContent, "utf8")
		console.log(`updated ${rel} (+${toAdd.length} lines)`)
	}
}

// ─── Phase 3: rewrite deep imports → module root ────────────────────────────

const DEEP_RE = /((?:\bfrom\s+|\bimport\s*\(?\s*))("@tutao\/[^"]+\/[^"]*?")/g

function rewriteFile(filePath) {
	const original = fs.readFileSync(filePath, "utf8")
	let modified = false

	const result = original.replace(DEEP_RE, (match, prefix, spec) => {
		const specifier = spec.replace(/^"|"$/g, "")
		if (KNOWN_SUBMODULE_ALIASES.has(specifier)) return match
		const parsed = parseDeepImport(specifier)
		if (!parsed) return match
		// If this was a namespace import, skip — it keeps the specific alias
		// (we already filtered these in Phase 1; here we check the surrounding context)
		const before = original.slice(0, original.indexOf(match))
		const lastNewline = before.lastIndexOf("\n")
		const lineStart = before.slice(lastNewline + 1)
		if (/import\s*\*/.test(lineStart)) return match
		modified = true
		return `${prefix}"${parsed.moduleAlias}"`
	})

	if (!modified) return
	if (DRY_RUN) {
		console.log(`[dry-run] would rewrite ${path.relative(ROOT_DIR, filePath)}`)
	} else {
		fs.writeFileSync(filePath, result, "utf8")
	}
}

for (const mod of COMBINED_APPS_MODULES) {
	const dir = path.join(SRC_DIR, mod)
	if (!fs.existsSync(dir)) continue
	for (const f of getAllTsFiles(dir)) rewriteFile(f)
}
for (const e of fs.readdirSync(SRC_DIR, { withFileTypes: true })) {
	if (e.isFile() && e.name.endsWith(".ts")) rewriteFile(path.join(SRC_DIR, e.name))
}

console.log("\nDone.")
