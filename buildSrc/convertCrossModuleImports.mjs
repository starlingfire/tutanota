#!/usr/bin/env node
/**
 * Converts relative cross-module imports to @tutao/* named imports.
 *
 * Run from the tutanota repo root:
 *   node buildSrc/convertCrossModuleImports.mjs [--dry-run]
 */

import path from "node:path"
import fs from "node:fs"
import { fileURLToPath } from "node:url"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, "..")
const SRC_DIR = path.join(ROOT_DIR, "src")

const DRY_RUN = process.argv.includes("--dry-run")

// These are the modules currently compiled together in tsconfig.combined-apps.json.
// We process only files within these directories.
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

// All direct subdirectories of src/ — every relative import crossing into one
// of these is a cross-module import and must be converted.
function getSrcModules() {
	return new Set(fs.readdirSync(SRC_DIR, { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name))
}

function getAllTsFiles(dir) {
	const files = []
	function walk(d) {
		for (const entry of fs.readdirSync(d, { withFileTypes: true })) {
			const full = path.join(d, entry.name)
			if (entry.isDirectory()) {
				walk(full)
			} else if (entry.isFile() && (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx"))) {
				files.push(full)
			}
		}
	}
	walk(dir)
	return files
}

// Returns the first path component under src/ for the given absolute file path,
// or null if the file is directly in src/ (no module).
function moduleOf(absPath) {
	const rel = path.relative(SRC_DIR, absPath)
	const parts = rel.split(path.sep)
	return parts.length > 1 ? parts[0] : null
}

// Given a relative import specifier (like "../../common/utils/Foo.js") and the
// absolute path of the file containing the import, return the @tutao/* equivalent
// if the import crosses a module boundary, or null otherwise.
function toNamedImport(importSpecifier, fromFilePath, allSrcModules) {
	if (!importSpecifier.startsWith("../")) return null

	const fileDir = path.dirname(fromFilePath)
	const currentModule = moduleOf(fromFilePath)

	// Resolve the specifier (handle explicit .js extension used for ESM)
	const hasJsExt = importSpecifier.endsWith(".js")
	const specifierNoExt = hasJsExt ? importSpecifier.slice(0, -3) : importSpecifier

	const resolved = path.resolve(fileDir, specifierNoExt)

	// Must resolve somewhere inside src/
	if (!resolved.startsWith(SRC_DIR + path.sep)) return null

	const relToSrc = path.relative(SRC_DIR, resolved)
	const parts = relToSrc.split(path.sep)
	const targetModule = parts[0]

	// Skip intra-module references (files within the same module's subdirectories)
	if (targetModule === currentModule) return null

	// Skip if target is not a recognised src/ module directory
	if (!allSrcModules.has(targetModule)) return null

	const subPath = parts.slice(1).join("/")
	const suffix = hasJsExt ? ".js" : ""
	return subPath ? `@tutao/${targetModule}/${subPath}${suffix}` : `@tutao/${targetModule}`
}

// Replaces all cross-module relative import specifiers in a file's content.
// Returns the new content, or null if nothing changed.
function convertContent(content, filePath, allSrcModules) {
	// Match the module specifier string in:
	//   from "..."          (static import / re-export)
	//   import("...")       (dynamic import)
	//   import "..."        (side-effect import)
	// Only double-quoted strings starting with "../" are relevant here
	// (the codebase uses double quotes exclusively for imports).
	const RE = /((?:\bfrom\s+|\bimport\s*\(?\s*))(")(\.\.\/[^"]*?)(")/g

	let modified = false
	const result = content.replace(RE, (match, prefix, openQ, specifier, closeQ) => {
		const named = toNamedImport(specifier, filePath, allSrcModules)
		if (named) {
			modified = true
			return `${prefix}${openQ}${named}${closeQ}`
		}
		return match
	})

	return modified ? result : null
}

// --- main ---

const allSrcModules = getSrcModules()
let totalFiles = 0
let modifiedFiles = 0

for (const mod of COMBINED_APPS_MODULES) {
	const modDir = path.join(SRC_DIR, mod)
	if (!fs.existsSync(modDir)) {
		console.warn(`[skip] module directory not found: ${modDir}`)
		continue
	}

	for (const file of getAllTsFiles(modDir)) {
		totalFiles++
		const original = fs.readFileSync(file, "utf8")
		const converted = convertContent(original, file, allSrcModules)
		if (converted !== null) {
			modifiedFiles++
			const rel = path.relative(ROOT_DIR, file)
			if (DRY_RUN) {
				console.log(`[dry-run] would modify: ${rel}`)
			} else {
				fs.writeFileSync(file, converted, "utf8")
				console.log(`modified: ${rel}`)
			}
		}
	}
}

// Also handle .ts files directly in src/ (included via "./*.ts" in combined-apps.json)
for (const entry of fs.readdirSync(SRC_DIR, { withFileTypes: true })) {
	if (entry.isFile() && (entry.name.endsWith(".ts") || entry.name.endsWith(".tsx"))) {
		totalFiles++
		const file = path.join(SRC_DIR, entry.name)
		const original = fs.readFileSync(file, "utf8")
		const converted = convertContent(original, file, allSrcModules)
		if (converted !== null) {
			modifiedFiles++
			if (DRY_RUN) {
				console.log(`[dry-run] would modify: src/${entry.name}`)
			} else {
				fs.writeFileSync(file, converted, "utf8")
				console.log(`modified: src/${entry.name}`)
			}
		}
	}
}

console.log(`\n${DRY_RUN ? "[dry-run] " : ""}${modifiedFiles} / ${totalFiles} files modified`)
