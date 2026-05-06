#!/usr/bin/env node
/**
 * Reverts @tutao/COMBINED_APPS_MODULE named imports back to direct relative file imports.
 *
 * Phase 1: Build a symbol→sourceFile map for each module by parsing barrel index.ts files.
 * Phase 2: For every .ts/.tsx file in COMBINED_APPS_MODULES (and src/*.ts), replace
 *          `import { X } from "@tutao/<module>"` with relative imports that point directly
 *          to the file that exports X.  Unresolved symbols fall back to the original alias.
 *
 * Run from repo root:
 *   node buildSrc/revertToRelativeImports.mjs [--dry-run]
 */

import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, "..")
const SRC_DIR = path.join(ROOT_DIR, "src")
const DRY_RUN = process.argv.includes("--dry-run")

// Modules whose cross-module imports were converted to @tutao/* by convertCrossModuleImports.mjs.
// Only these will be reverted; imports from @tutao/utils, @tutao/app-env, etc. stay as-is.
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

// ─── Phase 1: build symbol → source-file map ─────────────────────────────────

// moduleSymbolMap: moduleName → Map<exportedSymbol, subpathRelativeToModuleDir (no extension)>
const moduleSymbolMap = new Map()

function addSymbol(module, symbol, subpath) {
	if (!moduleSymbolMap.has(module)) moduleSymbolMap.set(module, new Map())
	const m = moduleSymbolMap.get(module)
	if (!m.has(symbol)) m.set(symbol, subpath) // first match wins
}

/** Extract the names of every symbol exported by a TypeScript source file. */
function extractExports(content) {
	const names = new Set()

	// export [declare] [abstract] [async] (const enum|const|let|var|function[*]|class|type|interface|enum) NAME
	// Note: no \b after function\*? because * is a non-word char so \b never fires there
	const DECL_RE =
		/^export\s+(?:declare\s+)?(?:abstract\s+)?(?:async\s+)?(?:const\s+enum\b|const\b|let\b|var\b|function\*?|class\b|type\b|interface\b|enum\b)\s+([A-Za-z_$][A-Za-z0-9_$]*)/gm
	for (const m of content.matchAll(DECL_RE)) names.add(m[1])

	// export [type] { A, type B as C, default as D }  [from "..."]
	const GROUP_RE = /^export\s+(?:type\s+)?\{([^}]+)\}/gm
	for (const m of content.matchAll(GROUP_RE)) {
		for (const raw of m[1].split(",")) {
			const item = raw.trim()
			if (!item) continue
			const noType = item.startsWith("type ") ? item.slice(5).trim() : item
			const asParts = noType.split(/\s+as\s+/)
			const exported = (asParts.length > 1 ? asParts[1] : asParts[0]).trim()
			if (exported && exported !== "*") names.add(exported)
		}
	}

	// export * as NS from "..." → NS is the exported name
	for (const m of content.matchAll(/^export\s+\*\s+as\s+([A-Za-z_$][A-Za-z0-9_$]*)\s+from/gm)) names.add(m[1])

	// export default → symbol name 'default'
	if (/^export\s+default\b/m.test(content)) names.add("default")

	return [...names]
}

/**
 * Read a source file and add all its exported symbols to the module symbol map,
 * following intra-module `export * from "./relative"` chains recursively.
 */
function collectFromFile(module, subpath, moduleDir, depth = 0) {
	if (depth > 5) return

	const tryPaths = subpath.match(/\.(ts|tsx)$/)
		? [path.join(moduleDir, subpath)]
		: [
				path.join(moduleDir, subpath + ".ts"),
				path.join(moduleDir, subpath + ".tsx"),
				path.join(moduleDir, subpath, "index.ts"),
		  ]

	let filePath = null
	for (const c of tryPaths) {
		if (fs.existsSync(c)) {
			filePath = c
			break
		}
	}
	if (!filePath) {
		if (depth === 0) console.warn(`  [warn] not found: ${subpath} in module ${module}`)
		return
	}

	const content = fs.readFileSync(filePath, "utf8")
	const exported = extractExports(content)

	// Normalise: relative to moduleDir, forward slashes, no extension
	const relFromModule = path.relative(moduleDir, filePath).replace(/\\/g, "/").replace(/\.(tsx?)$/, "")

	for (const sym of exported) addSymbol(module, sym, relFromModule)

	// Follow intra-module export * chains
	for (const m of content.matchAll(/^export\s+\*\s+from\s+"(\.\.?\/[^"]+)"/gm)) {
		const target = path.resolve(path.dirname(filePath), m[1])
		if (target.startsWith(moduleDir + path.sep) || target.startsWith(moduleDir + "/")) {
			const nestedRel = path.relative(moduleDir, target).replace(/\\/g, "/")
			collectFromFile(module, nestedRel, moduleDir, depth + 1)
		}
	}
}

for (const module of COMBINED_APPS_MODULES) {
	const moduleDir = path.join(SRC_DIR, module)
	if (!fs.existsSync(moduleDir)) continue

	const indexPath = path.join(moduleDir, "index.ts")
	if (!fs.existsSync(indexPath)) {
		console.warn(`[skip] no index.ts: ${module}`)
		continue
	}

	const content = fs.readFileSync(indexPath, "utf8")

	// export * [as NS] from "./subpath"
	for (const m of content.matchAll(/export\s+\*(?:\s+as\s+(\w+))?\s+from\s+"\.\/([^"]+)"/g)) {
		if (m[1]) {
			// namespace re-export: export * as NS from "./X" → NS maps to barrel index
			addSymbol(module, m[1], "index")
		} else {
			collectFromFile(module, m[2], moduleDir)
		}
	}

	// export [type] { A, B as C } from "./subpath"  (explicit re-exports in barrel)
	for (const m of content.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}\s+from\s+"\.\/([^"]+)"/gs)) {
		const subpath = m[2]
		for (const raw of m[1].split(",")) {
			const item = raw.trim()
			if (!item) continue
			const noType = item.startsWith("type ") ? item.slice(5).trim() : item
			const asParts = noType.split(/\s+as\s+/)
			const exported = (asParts.length > 1 ? asParts[1] : asParts[0]).trim()
			if (exported) addSymbol(module, exported, subpath)
		}
	}
}

// ─── Phase 2: rewrite import statements ──────────────────────────────────────

function getAllTsFiles(dir) {
	const result = []
	function walk(d) {
		for (const e of fs.readdirSync(d, { withFileTypes: true })) {
			const full = path.join(d, e.name)
			if (e.isDirectory()) walk(full)
			else if (e.isFile() && /\.(ts|tsx)$/.test(e.name)) result.push(full)
		}
	}
	walk(dir)
	return result
}

/** Compute the relative import specifier (no extension) from one file to another. */
function relSpec(fromFile, toFileNoExt) {
	const fromDir = path.dirname(fromFile)
	let rel = path.relative(fromDir, toFileNoExt).replace(/\\/g, "/")
	if (!rel.startsWith(".")) rel = "./" + rel
	return rel
}

/** Parse "A, type B, C as D" into structured items. */
function parseClause(clause) {
	return clause
		.split(",")
		.map((s) => s.trim())
		.filter(Boolean)
		.map((item) => {
			const typeOnly = item.startsWith("type ")
			const rest = typeOnly ? item.slice(5).trim() : item
			const [localName, alias] = rest.split(/\s+as\s+/).map((s) => s.trim())
			return { name: localName, typeOnly, alias: alias ?? null }
		})
}

/** Emit one import/export statement. */
function buildStatement(keyword, isTypeOnly, items, specifier) {
	const clause = items
		.map(({ name, typeOnly, alias }) => {
			const tp = !isTypeOnly && typeOnly ? "type " : ""
			const as = alias && alias !== name ? ` as ${alias}` : ""
			return `${tp}${name}${as}`
		})
		.join(", ")
	const typeKw = isTypeOnly ? " type" : ""
	return `${keyword}${typeKw} { ${clause} } from "${specifier}"`
}

let totalModified = 0
const unresolvedReport = []

function rewriteFile(filePath) {
	const original = fs.readFileSync(filePath, "utf8")
	let result = original

	// Collect replacements as { start, end, text } then apply in reverse order.
	const replacements = []

	// ── Named imports/re-exports: (import|export) [type] { clause } from "@tutao/MODULE"
	const NAMED_RE = /(import|export)(\s+type)?\s*\{([^}]*)\}\s*from\s*"(@tutao\/([\w-]+))"/gs
	for (const m of result.matchAll(NAMED_RE)) {
		const [full, keyword, typeKw, clauseRaw, specifier, moduleName] = m
		if (!COMBINED_APPS_MODULES.has(moduleName)) continue

		const symMap = moduleSymbolMap.get(moduleName)
		if (!symMap) continue

		const isTypeOnly = !!typeKw
		const items = parseClause(clauseRaw)
		const moduleDir = path.join(SRC_DIR, moduleName)

		// Group by resolved source file; unresolved fall back to original alias
		const byFile = new Map()
		const unresolved = []

		for (const item of items) {
			const subpath = symMap.get(item.name)
			if (subpath) {
				if (!byFile.has(subpath)) byFile.set(subpath, [])
				byFile.get(subpath).push(item)
			} else {
				unresolved.push(item)
			}
		}

		const newLines = []
		for (const [subpath, fileItems] of [...byFile.entries()].sort()) {
			const spec = relSpec(filePath, path.join(moduleDir, subpath))
			newLines.push(buildStatement(keyword, isTypeOnly, fileItems, spec))
		}
		if (unresolved.length > 0) {
			unresolvedReport.push(`${path.relative(ROOT_DIR, filePath)}: [${unresolved.map((i) => i.name).join(", ")}] from ${specifier}`)
			newLines.push(buildStatement(keyword, isTypeOnly, unresolved, specifier))
		}

		if (newLines.length) replacements.push({ start: m.index, end: m.index + full.length, text: newLines.join("\n") })
	}

	// ── Namespace imports: import [type] * as NS from "@tutao/MODULE"
	const NS_RE = /\bimport(\s+type)?\s+\*\s+as\s+(\w+)\s+from\s*"(@tutao\/([\w-]+))"/g
	for (const m of result.matchAll(NS_RE)) {
		const [full, typeKw, nsName, , moduleName] = m
		if (!COMBINED_APPS_MODULES.has(moduleName)) continue
		const spec = relSpec(filePath, path.join(SRC_DIR, moduleName, "index"))
		replacements.push({ start: m.index, end: m.index + full.length, text: `import${typeKw ?? ""} * as ${nsName} from "${spec}"` })
	}

	// ── export * [as NS] from "@tutao/MODULE"
	const STAR_RE = /\bexport\s+\*(?:\s+as\s+(\w+))?\s+from\s*"(@tutao\/([\w-]+))"/g
	for (const m of result.matchAll(STAR_RE)) {
		const [full, nsName, , moduleName] = m
		if (!COMBINED_APPS_MODULES.has(moduleName)) continue
		const spec = relSpec(filePath, path.join(SRC_DIR, moduleName, "index"))
		const asClause = nsName ? ` * as ${nsName}` : " *"
		replacements.push({ start: m.index, end: m.index + full.length, text: `export${asClause} from "${spec}"` })
	}

	// ── Dynamic imports: import("@tutao/MODULE")
	const DYN_RE = /\bimport\s*\(\s*"(@tutao\/([\w-]+))"\s*\)/g
	for (const m of result.matchAll(DYN_RE)) {
		const [full, , moduleName] = m
		if (!COMBINED_APPS_MODULES.has(moduleName)) continue
		const spec = relSpec(filePath, path.join(SRC_DIR, moduleName, "index"))
		replacements.push({ start: m.index, end: m.index + full.length, text: `import("${spec}")` })
	}

	if (!replacements.length) return

	// Apply in reverse order to preserve character offsets
	replacements.sort((a, b) => b.start - a.start)
	// Deduplicate by start position (shouldn't happen but be safe)
	const seen = new Set()
	for (const r of replacements) {
		const key = r.start
		if (seen.has(key)) continue
		seen.add(key)
		result = result.slice(0, r.start) + r.text + result.slice(r.end)
	}

	if (result === original) return

	totalModified++
	const rel = path.relative(ROOT_DIR, filePath)
	if (DRY_RUN) {
		console.log(`[dry-run] ${rel}`)
	} else {
		fs.writeFileSync(filePath, result, "utf8")
		console.log(`modified: ${rel}`)
	}
}

// Process all files in COMBINED_APPS_MODULES
for (const mod of COMBINED_APPS_MODULES) {
	const dir = path.join(SRC_DIR, mod)
	if (!fs.existsSync(dir)) continue
	for (const f of getAllTsFiles(dir)) rewriteFile(f)
}
// Also process files directly in src/ (e.g., src/RootView.ts, src/TopLevelView.ts)
for (const e of fs.readdirSync(SRC_DIR, { withFileTypes: true })) {
	if (e.isFile() && /\.(ts|tsx)$/.test(e.name)) rewriteFile(path.join(SRC_DIR, e.name))
}

if (unresolvedReport.length) {
	console.log(`\n[unresolved symbols — kept on @tutao alias]:`)
	for (const line of unresolvedReport) console.log("  " + line)
}
console.log(`\n${DRY_RUN ? "[dry-run] " : ""}${totalModified} files modified.`)
