#!/usr/bin/env node
/**
 * scan-lucide-icons.js
 *
 * Scans the locally cloned Lucide repository, builds a normalized icon manifest,
 * and generates Vue 2 + Vue 3 dual-compatible icon components into src/icons/.
 *
 * Default mode is INCREMENTAL: only icons that are not yet in the project are
 * generated. An icon counts as "existing" when its kebab name is in the manifest,
 * OR src/icons/<Pascal>.vue exists, OR Wki<Pascal> is already exported. Existing
 * files (including hand-written ones) are never overwritten unless --force.
 *
 * Usage:
 *   node scripts/scan-lucide-icons.js                       # generate missing icons only
 *   node scripts/scan-lucide-icons.js --dry-run             # list what would be generated, write nothing
 *   node scripts/scan-lucide-icons.js --limit 5             # only first N missing icons (alphabetical)
 *   node scripts/scan-lucide-icons.js --lucide /abs/path    # override lucide repo path
 *   node scripts/scan-lucide-icons.js --force               # also regenerate icons already in the manifest
 *                                                           # (hand-written files that are not in the manifest stay protected)
 *
 * Output:
 *   scripts/generated/icons/manifest.json   (merged with existing entries)
 *   src/icons/<PascalName>.vue              (one per new icon)
 *   src/icons/index.js                      (new exports inserted into the fenced block;
 *                                            existing lines in the block are preserved)
 */

import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { dirname, extname, join, relative, resolve } from 'node:path'

const __dirname = dirname(fileURLToPath(import.meta.url))

// -------------------- args --------------------

function parseArgs(argv) {
  const out = { limit: Infinity, lucide: null, dryRun: false, force: false }
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i]
    if (a === '--limit') out.limit = parseInt(argv[++i], 10)
    else if (a === '--lucide') out.lucide = argv[++i]
    else if (a === '--dry-run') out.dryRun = true
    else if (a === '--force') out.force = true
  }
  return out
}

const args = parseArgs(process.argv)

// -------------------- paths --------------------

const REPO_ROOT = resolve(__dirname, '..')
const LUCIDE_ROOT = args.lucide || resolve(REPO_ROOT, '..', 'lucide')
const LUCIDE_ICONS = join(LUCIDE_ROOT, 'icons')
const OUT_MANIFEST = join(REPO_ROOT, 'scripts', 'generated', 'icons', 'manifest.json')
const OUT_ICONS_DIR = join(REPO_ROOT, 'src', 'icons')
const OUT_INDEX = join(OUT_ICONS_DIR, 'index.js')

// -------------------- helpers --------------------

function ensureDir(p) {
  mkdirSync(p, { recursive: true })
}

function toPascalCase(kebab) {
  return kebab
    .split(/[-_]/g)
    .filter(Boolean)
    .map(w => w[0].toUpperCase() + w.slice(1))
    .join('')
}

function toComponentName(kebab) {
  // numeric-prefixed names (e.g. "2fa", "3d-glasses") cannot start with a digit
  // in JS identifiers or Vue component names — prefix with "N".
  const pascal = toPascalCase(kebab)
  return /^[0-9]/.test(pascal) ? 'N' + pascal : pascal
}

// -------------------- Step 1: scan filesystem --------------------

function scanLucideIcons(rootDir) {
  if (!existsSync(rootDir)) {
    throw new Error(`Lucide icons directory not found: ${rootDir}`)
  }
  const files = readdirSync(rootDir)
  const byName = new Map()
  for (const f of files) {
    const ext = extname(f).toLowerCase()
    if (ext !== '.svg' && ext !== '.json') continue
    const base = f.slice(0, -ext.length)
    if (!byName.has(base)) byName.set(base, { name: base, svg: null, json: null })
    const entry = byName.get(base)
    if (ext === '.svg') entry.svg = join(rootDir, f)
    if (ext === '.json') entry.json = join(rootDir, f)
  }
  const grouped = []
  for (const entry of byName.values()) {
    if (!entry.svg) continue
    grouped.push(entry)
  }
  grouped.sort((a, b) => a.name.localeCompare(b.name))
  return grouped
}

// -------------------- Step 2: parse svg + metadata --------------------

function readJsonSafe(p) {
  if (!p) return null
  try {
    return JSON.parse(readFileSync(p, 'utf8'))
  } catch {
    return null
  }
}

const EXTENDS_PREFIX = '$extends:'

// Upstream Lucide categories intentionally not surfaced in this kit: every icon
// carrying them also has an older category, so dropping the label loses nothing
// and keeps the Storybook sidebar compact. Keep `letters-digits` (no old fit).
const DROPPED_CATEGORIES = new Set(['ai', 'education', 'logistics'])

/**
 * Lucide encodes "inherit the categories of icon X" as "$extends:X" inside
 * `categories`. Resolve it recursively into the real category names.
 * Unresolvable targets are dropped (and reported via `warnings`).
 */
function resolveCategories(rawCategories, warnings, ownerName, seen = new Set()) {
  const out = []
  for (const c of rawCategories || []) {
    if (typeof c === 'string' && c.startsWith(EXTENDS_PREFIX)) {
      const target = c.slice(EXTENDS_PREFIX.length)
      if (seen.has(target)) continue // cycle guard
      const meta = readJsonSafe(join(LUCIDE_ICONS, `${target}.json`))
      if (!meta) {
        warnings.push(`${ownerName}: cannot resolve ${c}`)
        continue
      }
      out.push(...resolveCategories(meta.categories, warnings, ownerName, new Set([...seen, target])))
    } else {
      out.push(c)
    }
  }
  return [...new Set(out)].filter(c => !DROPPED_CATEGORIES.has(c))
}

function extractSvgInner(svgRaw) {
  const openMatch = svgRaw.match(/<svg[^>]*>/)
  const closeMatch = svgRaw.match(/<\/svg>\s*$/)
  if (!openMatch || !closeMatch) {
    throw new Error('Malformed SVG: missing <svg>/</svg> tags')
  }
  const inner = svgRaw.slice(openMatch.index + openMatch[0].length, closeMatch.index)
  return inner.trim()
}

function reindentInner(inner) {
  const lines = inner
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean)
  return lines.map(l => `      ${l}`).join('\n')
}

// -------------------- Step 3: build manifest --------------------

const categoryWarnings = []

function buildManifest(grouped, limit) {
  const slice = grouped.slice(0, Math.min(limit, grouped.length))
  const entries = []
  const skipped = []
  for (const g of slice) {
    try {
      const svgRaw = readFileSync(g.svg, 'utf8')
      const inner = extractSvgInner(svgRaw)
      const meta = readJsonSafe(g.json) || {}
      const pascal = toComponentName(g.name)
      entries.push({
        name: g.name,
        kebabName: g.name,
        pascalName: pascal,
        componentName: pascal,
        displayName: `Wki${pascal}`,
        svgRaw,
        svgInner: inner,
        metadata: {
          tags: meta.tags || [],
          categories: resolveCategories(meta.categories, categoryWarnings, g.name),
          contributors: meta.contributors || []
        },
        generation: {
          importName: `Wki${pascal}`,
          exportName: `Wki${pascal}`,
          fileName: `${pascal}.vue`,
          directory: 'src/icons',
          pascalName: pascal,
          kebabName: g.name
        }
      })
    } catch (e) {
      skipped.push({ name: g.name, reason: e.message })
    }
  }
  return { entries, skipped, totalAvailable: grouped.length }
}

// -------------------- Step 4: generate Vue component --------------------

function generateVueComponent(entry) {
  const innerIndented = reindentInner(entry.svgInner)
  return `<template>
  <BaseIcon v-bind="$attrs" v-on="listeners">
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    >
${innerIndented}
    </svg>
  </BaseIcon>
</template>

<script>
import BaseIcon from './BaseIcon.vue'

export default {
  name: '${entry.pascalName}',
  components: { BaseIcon },
  inheritAttrs: false,
  emits: [],
  computed: {
    listeners() {
      return this.$listeners || {}
    }
  }
}
</script>
`
}

// -------------------- Step 5: detect what already exists --------------------

const EXPORT_MARKER_START = '// --- AUTO-GENERATED LUCIDE EXPORTS START ---'
const EXPORT_MARKER_END = '// --- AUTO-GENERATED LUCIDE EXPORTS END ---'

function readExistingManifest() {
  if (!existsSync(OUT_MANIFEST)) return { icons: [] }
  try {
    const m = JSON.parse(readFileSync(OUT_MANIFEST, 'utf8'))
    return { ...m, icons: Array.isArray(m.icons) ? m.icons : [] }
  } catch (e) {
    throw new Error(`Cannot parse existing manifest ${OUT_MANIFEST}: ${e.message}`)
  }
}

function readExistingExports() {
  const names = new Set()
  if (!existsSync(OUT_INDEX)) return names
  const re = /export\s*\{\s*default\s+as\s+(\w+)\s*\}/g
  const src = readFileSync(OUT_INDEX, 'utf8')
  let m
  while ((m = re.exec(src)) !== null) names.add(m[1])
  return names
}

/**
 * Split grouped lucide icons into: toGenerate / skipped (already present).
 * Reasons: in-manifest | file-exists | already-exported.
 * `in-manifest` is bypassed by --force; file-exists/already-exported for icons
 * NOT in the manifest (= hand-written) are always protected.
 */
function classify(grouped, manifest) {
  const inManifest = new Set(manifest.icons.map(i => i.name))
  const files = new Set(readdirSync(OUT_ICONS_DIR))
  const exported = readExistingExports()

  // Case-insensitive filesystems (macOS/Windows) treat LetterS.vue and Letters.vue
  // as the same file, so two icons whose file names differ only by case cannot coexist.
  const takenLower = new Set([...files].map(f => f.toLowerCase()))

  const toGenerate = []
  const present = []
  const collisions = []
  for (const g of grouped) {
    const pascal = toComponentName(g.name)
    const known = inManifest.has(g.name)
    const fileExists = files.has(`${pascal}.vue`)
    const isExported = exported.has(`Wki${pascal}`)

    if (!known && (fileExists || isExported)) {
      collisions.push({ name: g.name, reason: 'collision-with-handwritten', file: `${pascal}.vue` })
    } else if (known && !args.force) {
      present.push(g.name)
    } else if (!fileExists && takenLower.has(`${pascal}.vue`.toLowerCase())) {
      collisions.push({ name: g.name, reason: 'case-insensitive-collision', file: `${pascal}.vue` })
    } else {
      takenLower.add(`${pascal}.vue`.toLowerCase())
      toGenerate.push(g)
    }
  }
  return { toGenerate, present, collisions }
}

// -------------------- Step 6: write outputs --------------------

function slimEntry(e) {
  return {
    name: e.name,
    componentName: e.componentName,
    displayName: e.displayName,
    pascalName: e.pascalName,
    kebabName: e.kebabName,
    fileName: e.generation.fileName,
    directory: e.generation.directory,
    metadata: e.metadata
  }
}

function lucideCommit() {
  try {
    return execFileSync('git', ['-C', LUCIDE_ROOT, 'rev-parse', '--short', 'HEAD'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore']
    }).trim()
  } catch {
    return null
  }
}

function writeManifest(existing, newEntries, totalAvailable, skipped) {
  ensureDir(dirname(OUT_MANIFEST))
  // Self-heal entries written by older runs that kept raw "$extends:*" categories.
  for (const i of existing.icons) {
    const cats = (i.metadata && i.metadata.categories) || []
    if (cats.some(c => String(c).startsWith(EXTENDS_PREFIX) || DROPPED_CATEGORIES.has(c))) {
      const meta = readJsonSafe(join(LUCIDE_ICONS, `${i.name}.json`))
      i.metadata.categories = resolveCategories(meta ? meta.categories : cats, categoryWarnings, i.name)
    }
  }
  const byName = new Map(existing.icons.map(i => [i.name, i]))
  for (const e of newEntries) byName.set(e.name, slimEntry(e))
  const icons = [...byName.values()].sort((a, b) => a.name.localeCompare(b.name))
  writeFileSync(
    OUT_MANIFEST,
    JSON.stringify(
      {
        generatedAt: new Date().toISOString(),
        source: 'lucide/icons',
        sourceCommit: lucideCommit(),
        count: icons.length,
        totalAvailable,
        skipped,
        icons
      },
      null,
      2
    ) + '\n'
  )
  return icons.length
}

function writeComponents(entries) {
  ensureDir(OUT_ICONS_DIR)
  for (const entry of entries) {
    writeFileSync(join(OUT_ICONS_DIR, entry.generation.fileName), generateVueComponent(entry))
  }
}

// -------------------- Step 7: update src/icons/index.js --------------------

/**
 * Insert export lines for new icons into the fenced block. Existing lines in the
 * block (including hand-written ones) are left untouched; duplicates are skipped.
 */
function updateIndex(entries) {
  const existing = existsSync(OUT_INDEX) ? readFileSync(OUT_INDEX, 'utf8') : ''
  const exported = readExistingExports()

  const newLines = entries
    .filter(e => !exported.has(e.displayName))
    .sort((a, b) => a.displayName.localeCompare(b.displayName))
    .map(e => `export { default as ${e.displayName} } from './${e.generation.fileName}'`)
  if (newLines.length === 0) return 0

  const startIdx = existing.indexOf(EXPORT_MARKER_START)
  const endIdx = existing.indexOf(EXPORT_MARKER_END)

  let next
  if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
    const before = existing.slice(0, endIdx).replace(/\s+$/, '')
    const after = existing.slice(endIdx)
    next = `${before}\n${newLines.join('\n')}\n\n${after}`
  } else {
    const preserved = existing.trimEnd()
    next =
      (preserved ? preserved + '\n\n' : '') + `${EXPORT_MARKER_START}\n${newLines.join('\n')}\n\n${EXPORT_MARKER_END}\n`
  }
  writeFileSync(OUT_INDEX, next)
  return newLines.length
}

// -------------------- main --------------------

function main() {
  console.log(`[scan] lucide root: ${LUCIDE_ROOT} (${lucideCommit() || 'not a git repo'})`)
  console.log(`[scan] mode: ${args.force ? 'force' : 'incremental (missing only)'}`)
  console.log(`[scan] limit: ${args.limit === Infinity ? 'all' : args.limit}`)
  console.log(`[scan] dry-run: ${args.dryRun}`)

  const grouped = scanLucideIcons(LUCIDE_ICONS)
  console.log(`[scan] found ${grouped.length} svg files in lucide/icons`)

  const existingManifest = readExistingManifest()
  const { toGenerate, present, collisions } = classify(grouped, existingManifest)
  console.log(
    `[diff] missing: ${toGenerate.length}, already present: ${present.length}, collisions: ${collisions.length}`
  )

  const manifest = buildManifest(toGenerate, args.limit)
  manifest.totalAvailable = grouped.length
  console.log(`[manifest] new entries: ${manifest.entries.length}, malformed: ${manifest.skipped.length}`)

  if (args.dryRun) {
    for (const e of manifest.entries) console.log(`  + ${e.generation.fileName}  (${e.displayName})`)
  } else {
    writeComponents(manifest.entries)
    console.log(`[write] components: ${manifest.entries.length} files into ${relative(REPO_ROOT, OUT_ICONS_DIR)}`)
    const total = writeManifest(existingManifest, manifest.entries, grouped.length, manifest.skipped)
    console.log(`[write] manifest: ${relative(REPO_ROOT, OUT_MANIFEST)} (${total} icons total)`)
    const added = updateIndex(manifest.entries)
    console.log(`[write] exports: +${added} in ${relative(REPO_ROOT, OUT_INDEX)}`)
  }

  const skippedTotal = present.length + collisions.length + manifest.skipped.length
  console.log('')
  console.log(`Processed: ${grouped.length}`)
  console.log(`Generated: ${args.dryRun ? 0 : manifest.entries.length}`)
  console.log(`Skipped:   ${skippedTotal}`)
  console.log(`Failed:    ${manifest.skipped.length}`)
  if (collisions.length) {
    console.log('')
    console.log('Collisions (not generated — resolve manually):')
    for (const c of collisions) console.log(`  - ${c.name} -> ${c.file} [${c.reason}]`)
  }
  if (categoryWarnings.length) {
    console.log('')
    console.log('Category warnings:')
    for (const w of categoryWarnings) console.log(`  - ${w}`)
  }
  if (manifest.skipped.length) {
    console.log('')
    console.log('Malformed:')
    for (const s of manifest.skipped) console.log(`  - ${s.name}: ${s.reason}`)
  }
}

main()
