#!/usr/bin/env node
/**
 * Migration script: split src/common/ into per-chunk directories.
 *
 * Run from /tutanota:
 *   node buildSrc/migrate-common.mjs [--dry-run]
 *
 * What it does:
 *   1. Builds a mapping: old src-relative path → new src-relative path for every file in src/common/
 *   2. Creates destination directories
 *   3. Updates all relative import/export statements in ALL src/**\/\*.ts files
 *   4. Executes git mv for every moved file
 */

import path from "node:path"
import fs from "node:fs"

const DRY_RUN = process.argv.includes("--dry-run")
const ROOT = new URL("..", import.meta.url).pathname.replace(/\/$/, "")
const SRC = path.join(ROOT, "src")

// ---------------------------------------------------------------------------
// 1.  Path transformation rules (order matters — more specific first)
// ---------------------------------------------------------------------------

/**
 * Given a path relative to SRC (e.g. "common/api/common/Logger.ts"),
 * returns the new path relative to SRC, or null if the file should not move.
 */
function getNewRelPath(rel) {
	// ── mail-app ──────────────────────────────────────────────────────────────
	if (rel.startsWith("mail-app/")) {
		if (rel === "mail-app/app.ts") return "boot/app.ts"
		if (rel.startsWith("mail-app/gui/date/")) return "date-gui/" + rel.slice("mail-app/gui/date/".length)
		if (rel.startsWith("mail-app/mail/editor/")) return "mail-editor/" + rel.slice("mail-app/mail/editor/".length)
		if (rel.startsWith("mail-app/mail/view/")) return "mail-view/" + rel.slice("mail-app/mail/view/".length)
		if (rel.startsWith("mail-app/mail/export/")) return "mail-view/export/" + rel.slice("mail-app/mail/export/".length)
		if (rel.startsWith("mail-app/mail/import/")) return "mail-view/import/" + rel.slice("mail-app/mail/import/".length)
		if (rel.startsWith("mail-app/mail/press/")) return "mail-editor/press/" + rel.slice("mail-app/mail/press/".length)
		if (rel.startsWith("mail-app/mail/signature/")) return "mail-editor/signature/" + rel.slice("mail-app/mail/signature/".length)
		if (rel.startsWith("mail-app/mail/model/")) return "main/mail/model/" + rel.slice("mail-app/mail/model/".length)
		if (rel.startsWith("mail-app/contacts/model/")) return "main/contacts/model/" + rel.slice("mail-app/contacts/model/".length)
		if (rel.startsWith("mail-app/contacts/")) return "contacts/" + rel.slice("mail-app/contacts/".length)
		if (rel.startsWith("mail-app/search/model/")) return "main/search/model/" + rel.slice("mail-app/search/model/".length)
		if (rel.startsWith("mail-app/search/")) return "search/" + rel.slice("mail-app/search/".length)
		if (rel.startsWith("mail-app/settings/")) return "mail-settings/" + rel.slice("mail-app/settings/".length)
		if (rel.startsWith("mail-app/templates/")) return "mail-editor/templates/" + rel.slice("mail-app/templates/".length)
		if (rel.startsWith("mail-app/knowledgebase/")) return "mail-editor/knowledgebase/" + rel.slice("mail-app/knowledgebase/".length)
		if (rel.startsWith("mail-app/native/main/")) return "native-main/" + rel.slice("mail-app/native/main/".length)
		if (rel.startsWith("mail-app/workerUtils/worker/")) return "worker/" + rel.slice("mail-app/workerUtils/worker/".length)
		if (rel.startsWith("mail-app/workerUtils/offline/")) return "worker/offline/" + rel.slice("mail-app/workerUtils/offline/".length)
		if (rel.startsWith("mail-app/workerUtils/index/")) return "worker-search/" + rel.slice("mail-app/workerUtils/index/".length)
		if (rel.startsWith("mail-app/workerUtils/spamClassification/")) return "spam-classifier/" + rel.slice("mail-app/workerUtils/spamClassification/".length)
		if (rel.startsWith("mail-app/translations/")) return "translations/" + rel.slice("mail-app/translations/".length)
		return "main/" + rel.slice("mail-app/".length)
	}

	// ── calendar-app ──────────────────────────────────────────────────────────
	if (rel.startsWith("calendar-app/")) {
		if (rel === "calendar-app/calendar-app.ts") return "boot/calendar-app.ts"
		if (rel.startsWith("calendar-app/calendar/export/")) return "date-gui/calendar/export/" + rel.slice("calendar-app/calendar/export/".length)
		if (rel.startsWith("calendar-app/calendar/gui/")) return "date-gui/calendar/gui/" + rel.slice("calendar-app/calendar/gui/".length)
		if (rel.startsWith("calendar-app/calendar/model/")) return "date-gui/calendar/model/" + rel.slice("calendar-app/calendar/model/".length)
		if (rel.startsWith("calendar-app/calendar/search/model/")) return "main/calendar/search/model/" + rel.slice("calendar-app/calendar/search/model/".length)
		if (rel.startsWith("calendar-app/calendar/search/")) return "search/calendar/" + rel.slice("calendar-app/calendar/search/".length)
		if (rel.startsWith("calendar-app/calendar/view/")) return "calendar-view/" + rel.slice("calendar-app/calendar/view/".length)
		if (rel.startsWith("calendar-app/calendar/settings/")) return "calendar-settings/" + rel.slice("calendar-app/calendar/settings/".length)
		if (rel.startsWith("calendar-app/workerUtils/")) return "worker/calendar/" + rel.slice("calendar-app/workerUtils/".length)
		return "main/" + rel.slice("calendar-app/".length)
	}

	// ── drive-app ─────────────────────────────────────────────────────────────
	if (rel.startsWith("drive-app/drive/")) {
		return "drive/" + rel.slice("drive-app/drive/".length)
	}
	if (rel.startsWith("drive-app/")) {
		return "drive/" + rel.slice("drive-app/".length)
	}

	if (!rel.startsWith("common/")) return null

	// ── DAG-fix overrides: these common files import calendar/date-gui types ──
	if (rel === "common/api/main/CommonLocator.ts") return "date-gui/CommonLocator.ts"
	if (rel === "common/offline/CachePostLoginAction.ts") return "date-gui/CachePostLoginAction.ts"
	if (rel === "common/mailFunctionality/SendMailModel.ts") return "mail-editor/SendMailModel.ts"

	// ── common-min ──────────────────────────────────────────────────────────
	if (rel.startsWith("common/api/common/error/")) {
		return "common-min/" + path.basename(rel)
	}
	if (rel === "common/api/common/Logger.ts") return "common-min/Logger.ts"
	if (rel === "common/misc/parsing/ParserCombinator.ts") return "common-min/ParserCombinator.ts"

	// ── pow-worker ───────────────────────────────────────────────────────────
	if (rel === "common/api/common/pow-worker.ts") return "pow-worker/pow-worker.ts"

	// ── common chunk (api/common → common, strip "api/common/" prefix) ───────
	if (rel.startsWith("common/api/common/")) {
		return "common/" + rel.slice("common/api/common/".length)
	}

	// ── worker-lazy ──────────────────────────────────────────────────────────
	if (rel.startsWith("common/api/worker/facades/lazy/")) {
		return "worker-lazy/" + rel.slice("common/api/worker/facades/lazy/".length)
	}

	// ── worker-search ────────────────────────────────────────────────────────
	if (rel.startsWith("common/api/worker/search/")) {
		return "worker-search/" + rel.slice("common/api/worker/search/".length)
	}

	// ── pdf (three source dirs → pdf/) ───────────────────────────────────────
	if (rel.startsWith("common/api/worker/pdf/")) {
		return "pdf/" + rel.slice("common/api/worker/pdf/".length)
	}
	if (rel.startsWith("common/api/worker/invoicegen/")) {
		return "pdf/invoicegen/" + rel.slice("common/api/worker/invoicegen/".length)
	}
	if (rel.startsWith("common/api/worker/recoveryDocumentGenerator/")) {
		return "pdf/recoveryDocumentGenerator/" + rel.slice("common/api/worker/recoveryDocumentGenerator/".length)
	}

	// ── linkify ──────────────────────────────────────────────────────────────
	if (rel === "common/api/worker/Urlifier.ts") return "linkify/Urlifier.ts"

	// ── worker (rest of api/worker) ──────────────────────────────────────────
	if (rel.startsWith("common/api/worker/")) {
		return "worker/" + rel.slice("common/api/worker/".length)
	}

	// ── main (api/main) ──────────────────────────────────────────────────────
	if (rel.startsWith("common/api/main/")) {
		return "main/" + rel.slice("common/api/main/".length)
	}

	// ── gui-base ─────────────────────────────────────────────────────────────
	if (rel.startsWith("common/gui/base/")) {
		return "gui-base/" + rel.slice("common/gui/base/".length)
	}

	// ── mail-editor (gui/editor goes to mail-editor chunk) ───────────────────
	if (rel.startsWith("common/gui/editor/")) {
		return "mail-editor/editor/" + rel.slice("common/gui/editor/".length)
	}

	// ── main (rest of gui) ───────────────────────────────────────────────────
	if (rel.startsWith("common/gui/")) {
		return "main/gui/" + rel.slice("common/gui/".length)
	}

	// ── sanitizer ────────────────────────────────────────────────────────────
	if (rel.startsWith("common/misc/HtmlSanitizer")) {
		return "sanitizer/" + path.basename(rel)
	}

	// ── date-gui (specific misc files) ───────────────────────────────────────
	if (rel.startsWith("common/misc/DateParser")) {
		return "date-gui/" + path.basename(rel)
	}
	// ElevenYearsTutaUtils doesn't exist but keep rule for safety
	if (rel.startsWith("common/misc/ElevenYearsTutaUtils")) {
		return "date-gui/" + path.basename(rel)
	}

	// ── main (rest of misc) ──────────────────────────────────────────────────
	if (rel.startsWith("common/misc/")) {
		return "main/misc/" + rel.slice("common/misc/".length)
	}

	// ── date ─────────────────────────────────────────────────────────────────
	if (rel.startsWith("common/calendar/date/")) {
		return "date/" + rel.slice("common/calendar/date/".length)
	}

	// ── date-gui (calendar/gui) ───────────────────────────────────────────────
	if (rel.startsWith("common/calendar/gui/")) {
		return "date-gui/" + rel.slice("common/calendar/gui/".length)
	}

	// ── ui-extra (login/recover) ─────────────────────────────────────────────
	if (rel.startsWith("common/login/recover/")) {
		return "ui-extra/recover/" + rel.slice("common/login/recover/".length)
	}

	// ── login ────────────────────────────────────────────────────────────────
	if (rel.startsWith("common/login/")) {
		return "login/" + rel.slice("common/login/".length)
	}

	// ── signup ───────────────────────────────────────────────────────────────
	if (rel.startsWith("common/signup/")) {
		return "signup/" + rel.slice("common/signup/".length)
	}

	// ── settings ─────────────────────────────────────────────────────────────
	if (rel.startsWith("common/settings/")) {
		return "settings/" + rel.slice("common/settings/".length)
	}
	// pow-worker exception within subscription
	if (rel === "common/subscription/utils/ProofOfWorkCaptchaUtils.ts") {
		return "pow-worker/ProofOfWorkCaptchaUtils.ts"
	}
	if (rel.startsWith("common/subscription/")) {
		return "settings/subscription/" + rel.slice("common/subscription/".length)
	}
	if (rel.startsWith("common/ratings/")) {
		return "settings/ratings/" + rel.slice("common/ratings/".length)
	}
	if (rel.startsWith("common/termination/")) {
		return "settings/termination/" + rel.slice("common/termination/".length)
	}
	if (rel.startsWith("common/partner/")) {
		return "settings/partner/" + rel.slice("common/partner/".length)
	}

	// ── sharing ──────────────────────────────────────────────────────────────
	if (rel.startsWith("common/sharing/")) {
		return "sharing/" + rel.slice("common/sharing/".length)
	}

	// ── ui-extra (support) ───────────────────────────────────────────────────
	if (rel.startsWith("common/support/")) {
		return "ui-extra/support/" + rel.slice("common/support/".length)
	}

	// ── search ───────────────────────────────────────────────────────────────
	if (rel.startsWith("common/search/")) {
		return "search/" + rel.slice("common/search/".length)
	}

	// ── setup-wizard ─────────────────────────────────────────────────────────
	if (rel.startsWith("common/native/wizard/")) {
		return "setup-wizard/" + rel.slice("common/native/wizard/".length)
	}

	// ── native-main ──────────────────────────────────────────────────────────
	if (rel.startsWith("common/native/")) {
		return "native-main/" + rel.slice("common/native/".length)
	}

	// ── main (file, offline, serviceworker, etc.) ─────────────────────────────
	if (rel.startsWith("common/file/")) return "main/file/" + rel.slice("common/file/".length)
	if (rel.startsWith("common/offline/")) return "main/offline/" + rel.slice("common/offline/".length)
	if (rel.startsWith("common/serviceworker/")) return "main/serviceworker/" + rel.slice("common/serviceworker/".length)
	if (rel.startsWith("common/mailFunctionality/")) return "main/mailFunctionality/" + rel.slice("common/mailFunctionality/".length)
	if (rel.startsWith("common/contactsFunctionality/")) return "main/contactsFunctionality/" + rel.slice("common/contactsFunctionality/".length)

	// ── desktop (keep but promote to top-level src/desktop/) ─────────────────
	if (rel.startsWith("common/desktop/")) {
		return "desktop/" + rel.slice("common/desktop/".length)
	}

	// Unknown — leave in place (don't move)
	console.warn(`[migrate] No rule for: ${rel} — leaving in place`)
	return null
}

// ---------------------------------------------------------------------------
// 2.  Collect all source files and build the move map
// ---------------------------------------------------------------------------

function walkDir(dir, results = []) {
	for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
		const fullPath = path.join(dir, entry.name)
		if (entry.isDirectory()) {
			walkDir(fullPath, results)
		} else if (entry.isFile()) {
			results.push(fullPath)
		}
	}
	return results
}

// Map: absolute old path → absolute new path (only for files that move)
const moveMap = new Map()

// Walk all app directories that have been migrated to per-chunk structure.
// The import-rewrite phase below covers all src/ and test/ files.
for (const dir of ["common", "mail-app", "calendar-app", "drive-app"]) {
	const absDir = path.join(SRC, dir)
	if (!fs.existsSync(absDir)) continue
	for (const absPath of walkDir(absDir)) {
		const rel = path.relative(SRC, absPath).replace(/\\/g, "/")
		const newRel = getNewRelPath(rel)
		if (newRel !== null && newRel !== rel) {
			moveMap.set(absPath, path.join(SRC, newRel))
		}
	}
}

// ---------------------------------------------------------------------------
// 2b. Test file moves: mirror the chunk structure under test/tests/
// ---------------------------------------------------------------------------

const TESTS_DIR = path.join(ROOT, "test", "tests")

/**
 * Given a path relative to test/tests/ (e.g. "api/worker/crypto/CryptoFacadeTest.ts"),
 * returns the new path relative to test/tests/, or null if the file should not move.
 */
function getNewTestRelPath(rel) {
	// ── api/common ────────────────────────────────────────────────────────────
	if (rel.startsWith("api/common/error/")) return "common-min/" + rel.slice("api/common/error/".length)
	if (rel.startsWith("api/common/Logger")) return "common-min/" + path.basename(rel)
	if (rel.startsWith("api/common/pow-worker")) return "pow-worker/" + path.basename(rel)
	if (rel.startsWith("api/common/")) return "common/" + rel.slice("api/common/".length)

	// ── api/worker ────────────────────────────────────────────────────────────
	if (rel.startsWith("api/worker/facades/lazy/")) return "worker-lazy/" + rel.slice("api/worker/facades/lazy/".length)
	if (rel.startsWith("api/worker/search/")) return "worker-search/" + rel.slice("api/worker/search/".length)
	if (rel.startsWith("api/worker/pdf/")) return "pdf/" + rel.slice("api/worker/pdf/".length)
	if (rel.startsWith("api/worker/invoicegen/")) return "pdf/invoicegen/" + rel.slice("api/worker/invoicegen/".length)
	if (rel.startsWith("api/worker/")) return "worker/" + rel.slice("api/worker/".length)

	// ── api/main ─────────────────────────────────────────────────────────────
	if (rel.startsWith("api/main/CommonLocator")) return "date-gui/" + path.basename(rel)
	if (rel.startsWith("api/main/")) return "main/" + rel.slice("api/main/".length)

	// ── gui ───────────────────────────────────────────────────────────────────
	if (rel.startsWith("gui/base/")) return "gui-base/" + rel.slice("gui/base/".length)
	if (rel.startsWith("gui/editor/")) return "mail-editor/editor/" + rel.slice("gui/editor/".length)
	if (rel.startsWith("gui/animation/")) return "main/animation/" + rel.slice("gui/animation/".length)
	if (rel.startsWith("gui/")) return "main/gui/" + rel.slice("gui/".length)

	// ── misc ──────────────────────────────────────────────────────────────────
	if (rel.startsWith("misc/HtmlSanitizer")) return "sanitizer/" + path.basename(rel)
	if (rel.startsWith("misc/parsing/ParserCombinator")) return "common-min/parsing/" + path.basename(rel)
	if (rel.startsWith("misc/DateParser")) return "date-gui/" + path.basename(rel)
	if (rel.startsWith("misc/")) return "main/misc/" + rel.slice("misc/".length)

	// ── subscription ──────────────────────────────────────────────────────────
	if (rel.startsWith("subscription/")) return "settings/subscription/" + rel.slice("subscription/".length)

	// ── support ───────────────────────────────────────────────────────────────
	if (rel.startsWith("support/")) return "ui-extra/support/" + rel.slice("support/".length)

	// ── mail (mirrors mail-app/ source rules) ─────────────────────────────────
	if (rel.startsWith("mail/editor/")) return "mail-editor/" + rel.slice("mail/editor/".length)
	if (rel.startsWith("mail/view/")) return "mail-view/" + rel.slice("mail/view/".length)
	if (rel.startsWith("mail/export/")) return "mail-view/export/" + rel.slice("mail/export/".length)
	if (rel.startsWith("mail/model/")) return "main/mail/model/" + rel.slice("mail/model/".length)
	if (rel.startsWith("mail/")) return "main/mail/" + rel.slice("mail/".length)

	// contacts/ and translations/ map 1:1 to their target chunks — no move needed

	// ── calendar (mirrors calendar-app/ source rules) ─────────────────────────
	if (rel.startsWith("calendar/eventeditor/")) return "date-gui/calendar/eventeditor/" + rel.slice("calendar/eventeditor/".length)
	if (rel.startsWith("calendar/gui/")) return "date-gui/calendar/gui/" + rel.slice("calendar/gui/".length)
	if (rel.startsWith("calendar/")) return "date-gui/" + path.basename(rel)

	return null
}

const TEST_DIRS_TO_MIGRATE = ["api", "gui", "misc", "subscription", "support", "mail", "calendar"]

for (const dir of TEST_DIRS_TO_MIGRATE) {
	const absDir = path.join(TESTS_DIR, dir)
	if (!fs.existsSync(absDir)) continue
	for (const absPath of walkDir(absDir)) {
		const rel = path.relative(TESTS_DIR, absPath).replace(/\\/g, "/")
		const newRel = getNewTestRelPath(rel)
		if (newRel !== null && newRel !== rel) {
			moveMap.set(absPath, path.join(TESTS_DIR, newRel))
		}
	}
}

console.log(`[migrate] ${moveMap.size} files to move`)

// Reverse lookup: old abs → new abs (for import resolution)
const reverseMoveMap = new Map(moveMap) // same as moveMap

// ---------------------------------------------------------------------------
// 3.  Resolve a relative import string to an absolute file path
//     Returns an object { resolved, isMoved } where resolved is the absolute
//     path of the current target file (regardless of extension).
// ---------------------------------------------------------------------------

function resolveImport(importerAbsPath, importStr) {
	if (!importStr.startsWith("./") && !importStr.startsWith("../")) return null

	// Strip .js extension (TypeScript ESM style)
	const stripped = importStr.replace(/\.js$/, "")
	const base = path.resolve(path.dirname(importerAbsPath), stripped)

	// Try TypeScript source files first
	if (fs.existsSync(base + ".ts")) return base + ".ts"
	if (fs.existsSync(base + ".tsx")) return base + ".tsx"
	// Try TypeScript declaration files (e.g. types.d.ts)
	if (fs.existsSync(base + ".d.ts")) return base + ".d.ts"
	// Try directory index
	if (fs.existsSync(base + "/index.ts")) return base + "/index.ts"
	if (fs.existsSync(base + "/index.tsx")) return base + "/index.tsx"
	// Try .js files (vendored libs like luxon.js, purify.js, etc.)
	if (fs.existsSync(base + ".js")) return base + ".js"
	if (fs.existsSync(base + "/index.js")) return base + "/index.js"
	// Try exact path (might be a .mjs or other extension already stripped)
	if (fs.existsSync(base)) return base

	return null
}

// ---------------------------------------------------------------------------
// 4.  Compute the new import string given new importer & new importee paths
// ---------------------------------------------------------------------------

function computeNewImportStr(newImporterAbs, newImporteeAbs, originalImportStr) {
	const hadJsExt = originalImportStr.endsWith(".js")

	let rel = path.relative(path.dirname(newImporterAbs), path.dirname(newImporteeAbs))
	if (!rel || rel === ".") rel = "."
	if (!rel.startsWith(".")) rel = "./" + rel

	const base = rel + "/" + path.basename(newImporteeAbs).replace(/\.d\.ts$|\.ts$|\.tsx$|\.js$/, "")
	return hadJsExt ? base + ".js" : base
}

// ---------------------------------------------------------------------------
// 5.  Update imports in a single file
// ---------------------------------------------------------------------------

const importRe = /(['"])(\.\.?\/[^'"]+)(['"])/g

function updateFileImports(fileOldAbs, fileNewAbs, fileContent) {
	let changed = false
	const updated = fileContent.replace(importRe, (match, q1, importStr, q2) => {
		const resolvedOld = resolveImport(fileOldAbs, importStr)
		if (resolvedOld === null) return match

		const resolvedNew = reverseMoveMap.get(resolvedOld) ?? resolvedOld

		const newImportStr = computeNewImportStr(fileNewAbs, resolvedNew, importStr)
		if (newImportStr === importStr) return match

		changed = true
		return q1 + newImportStr + q2
	})
	return { content: updated, changed }
}

// ---------------------------------------------------------------------------
// 6.  Process ALL TypeScript files in src/
// ---------------------------------------------------------------------------

const TEST_DIR = path.join(ROOT, "test")
const allTsFiles = [...walkDir(SRC), ...walkDir(TEST_DIR)].filter((f) => f.endsWith(".ts") || f.endsWith(".tsx"))

console.log(`[migrate] Processing imports in ${allTsFiles.length} TS files…`)

const fileUpdates = new Map() // abs path → new content

for (const absPath of allTsFiles) {
	const fileNewAbs = reverseMoveMap.get(absPath) ?? absPath
	const content = fs.readFileSync(absPath, "utf8")
	const { content: updated, changed } = updateFileImports(absPath, fileNewAbs, content)
	if (changed) {
		fileUpdates.set(absPath, updated)
	}
}

console.log(`[migrate] ${fileUpdates.size} files need import updates`)

// ---------------------------------------------------------------------------
// 7.  Execute: create dirs, write import updates, git mv
// ---------------------------------------------------------------------------

if (DRY_RUN) {
	console.log("\n─── DRY RUN — no filesystem changes ───")
	console.log("\nFile moves:")
	for (const [oldAbs, newAbs] of moveMap) {
		console.log(`  ${path.relative(ROOT, oldAbs)}\n    → ${path.relative(ROOT, newAbs)}`)
	}
	console.log("\nImport updates in:")
	for (const absPath of fileUpdates.keys()) {
		if (!moveMap.has(absPath)) {
			// files that are not being moved but have imports to update
			console.log(`  ${path.relative(ROOT, absPath)}`)
		}
	}
	process.exit(0)
}

// 7a. Create all destination directories
const destDirs = new Set([...moveMap.values()].map((p) => path.dirname(p)))
for (const dir of destDirs) {
	fs.mkdirSync(dir, { recursive: true })
}

// 7b. Write updated import content for files that are NOT being moved
for (const [absPath, newContent] of fileUpdates) {
	if (!moveMap.has(absPath)) {
		fs.writeFileSync(absPath, newContent, "utf8")
	}
}

// 7c. Move each file and write updated content to new location
//     Process in sorted order so parent dirs exist before children
const sortedMoves = [...moveMap.entries()].sort(([a], [b]) => a.localeCompare(b))

for (const [oldAbs, newAbs] of sortedMoves) {
	const content = fileUpdates.has(oldAbs) ? fileUpdates.get(oldAbs) : fs.readFileSync(oldAbs, "utf8")
	fs.writeFileSync(newAbs, content, "utf8")
	fs.unlinkSync(oldAbs)
}

// ---------------------------------------------------------------------------
// 8.  Remove now-empty directories under src/common/
// ---------------------------------------------------------------------------

function removeEmptyDirs(dir) {
	if (!fs.existsSync(dir)) return
	const entries = fs.readdirSync(dir)
	for (const entry of entries) {
		const fullPath = path.join(dir, entry)
		if (fs.statSync(fullPath).isDirectory()) {
			removeEmptyDirs(fullPath)
		}
	}
	// Re-check after recursion
	if (fs.readdirSync(dir).length === 0) {
		fs.rmdirSync(dir)
		console.log(`[migrate] Removed empty dir: ${path.relative(ROOT, dir)}`)
	}
}

for (const dir of ["common", "mail-app", "calendar-app", "drive-app"]) {
	removeEmptyDirs(path.join(SRC, dir))
}

console.log("\n[migrate] Done. Run: npm run test:types  to verify.")
