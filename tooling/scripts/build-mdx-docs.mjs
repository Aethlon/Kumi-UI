/*
 * Builds MDX guides for every catalogued component.
 *
 * Run: node tooling/scripts/build-mdx-docs.mjs   (npm run docs:mdx)
 *
 * Sources, in order (docs-tree resolver prefers apps/docs/src/…,
 * then falls back to the legacy src/docs/… while the move is in flight):
 *   docs/catalog.ts            → slug, title, description, category
 *   docs/componentDocsData.ts  → curated API/a11y/motion tables when
 *                                present, plus the generic per-category
 *                                WHEN_TO_USE / A11Y / MOTION maps
 *   docs/demos/<slug>.tsx      → the Usage snippet (component import —
 *                                public registry form, @kumi/ui form, or
 *                                package-tree relative form — rewritten to
 *                                the public @/components/ui/<slug>,
 *                                default-export function trimmed)
 *
 * Guides over 1200 chars are treated as hand-written and are never
 * overwritten, so curated files such as button.mdx survive regrouping.
 * Catalog entries whose demo is still being written are skipped.
 * Demo files with no catalog entry yet get a supplemental guide so a
 * mid-write component never misses the Docs nav.
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join, relative, sep } from "node:path"

const ROOT = process.cwd()

/*
 * Docs-tree resolver: the docs app has moved to apps/docs/src (the old
 * src/docs/<path> is now apps/docs/src/<path>). Each path prefers the new
 * tree when it exists there and falls back to the legacy src/docs tree,
 * so the script keeps working mid-move.
 */
function resolveDocsPath(relativePath) {
  const appPath = join(ROOT, "apps/docs/src", relativePath)
  return existsSync(appPath) ? appPath : join(ROOT, "src/docs", relativePath)
}

const CATALOG_PATH = resolveDocsPath("catalog.ts")
const DOCS_DATA_PATH = resolveDocsPath("componentDocsData.ts")
/* Examples and guides live inside each component folder:
   packages/ui/src/<slug>/examples/<slug>.tsx and .../docs/<slug>.mdx */
const UI_DIR = join(ROOT, "packages/ui/src")
const DEMOS_DIR = UI_DIR
const MDX_DIR = UI_DIR

const HAND_WRITTEN_MIN_CHARS = 1200
const MAX_FUNCTION_LINES = 28

const ACRONYMS = { ai: "AI", otp: "OTP", ui: "UI", kbd: "Kbd" }

/* Category context for the intro paragraph; mirrors the generic maps. */
const CATEGORY_CONTEXT = {
  Core: "Core components are the everyday primitives other Kumi surfaces compose from.",
  Forms: "Form components cover labelled input, selection, and validation states.",
  Navigation: "Navigation components structure app shells, menus, and wayfinding.",
  Overlays: "Overlay components present a focused or contextual surface above the page.",
  "Data display": "Data display components present structured values, status, and charts for reading.",
  Conversation: "Conversation components compose chat threads between people and agents.",
  Composer: "Composer components form the prompt-input surface and its slots.",
  Agents: "Agent components make execution visible: plans, tool calls, approvals, and handoffs.",
  Developer: "Developer components surface IDE-style content such as files, diffs, terminals, and logs.",
  Intelligence: "Intelligence components show what an agent knows, spends, retrieves, and scores.",
  Generative: "Generative components render agent-returned interfaces and artifacts inside chat.",
}

/*
 * Supplemental categories for demos whose catalog entry has not landed yet.
 * Only consulted when the slug is absent from catalog.ts; entries can be
 * deleted as the catalog catches up.
 */
const SUPPLEMENTAL_CATEGORIES = {
  "activity-heatmap": "Data display",
  "event-calendar": "Data display",
  "funnel-chart": "Data display",
  "gantt-chart": "Data display",
  gauge: "Data display",
  "kanban-board": "Agents",
  "petri-net": "Intelligence",
  sparkline: "Data display",
  "threat-model": "Intelligence",
  treemap: "Data display",
}

const FALLBACK_WHEN_TO_USE = ["When the pattern matches the job this component was built for."]
const FALLBACK_WHEN_NOT_TO_USE = ["When a simpler existing primitive already covers the job."]
const FALLBACK_A11Y = [
  "Every interactive element keeps a visible focus-visible ring — never removed.",
  "Icon-only controls need an aria-label; status must never be conveyed by color alone.",
]
const FALLBACK_MOTION = [
  "Transitions are eased tweens (ease-snappy / ease-smooth) — never spring physics.",
  "prefers-reduced-motion is honoured globally, so motion collapses for users who request it.",
]

/* ------------------------------------------------------------------ */
/* Small JS-literal scanner (strings / comments aware)                */
/* ------------------------------------------------------------------ */

function unescapeJsString(raw) {
  let out = ""
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i]
    if (ch !== "\\") {
      out += ch
      continue
    }
    const next = raw[++i]
    if (next === undefined) break
    switch (next) {
      case "n": out += "\n"; break
      case "t": out += "\t"; break
      case "r": out += "\r"; break
      case "b": out += "\b"; break
      case "f": out += "\f"; break
      case "v": out += "\v"; break
      case "0": out += "\0"; break
      case "\n": break
      case "x": {
        const hex = raw.slice(i + 1, i + 3)
        out += String.fromCharCode(parseInt(hex, 16) || 0)
        i += 2
        break
      }
      case "u": {
        if (raw[i + 1] === "{") {
          const end = raw.indexOf("}", i + 2)
          out += String.fromCodePoint(parseInt(raw.slice(i + 2, end), 16) || 0)
          i = end
        } else {
          out += String.fromCharCode(parseInt(raw.slice(i + 1, i + 5), 16) || 0)
          i += 4
        }
        break
      }
      default: out += next
    }
  }
  return out
}

function skipString(text, start) {
  const quote = text[start]
  let i = start + 1
  while (i < text.length) {
    if (text[i] === "\\") i += 2
    else if (text[i] === quote) return i + 1
    else i++
  }
  return text.length
}

function skipComment(text, start) {
  if (text.startsWith("//", start)) {
    const end = text.indexOf("\n", start)
    return end === -1 ? text.length : end + 1
  }
  if (text.startsWith("/*", start)) {
    const end = text.indexOf("*/", start + 2)
    return end === -1 ? text.length : end + 2
  }
  return -1
}

function findMatching(text, openIdx, open, close) {
  let depth = 0
  let i = openIdx
  while (i < text.length) {
    const commented = skipComment(text, i)
    if (commented !== -1) { i = commented; continue }
    const ch = text[i]
    if (ch === '"' || ch === "'" || ch === "`") { i = skipString(text, i); continue }
    if (ch === open) depth++
    else if (ch === close) {
      depth--
      if (depth === 0) return i
    }
    i++
  }
  return -1
}

function skipSpace(text, i) {
  for (;;) {
    while (i < text.length && /\s/.test(text[i])) i++
    const commented = skipComment(text, i)
    if (commented === -1) return i
    i = commented
  }
}

function parseStringAt(text, i) {
  i = skipSpace(text, i)
  const quote = text[i]
  if (quote !== '"' && quote !== "'" && quote !== "`") return null
  const end = skipString(text, i)
  return { value: unescapeJsString(text.slice(i + 1, end - 1)), end }
}

/* First `{…}` / `[…]` block after a marker like `const WHEN_TO_USE`. */
function blockAfter(source, marker, open = "{", close = "}") {
  const at = source.indexOf(marker)
  if (at === -1) return null
  /* Skip the type annotation (it may contain its own braces) by
     searching from the assignment `=` onward. */
  const eq = source.indexOf("=", at)
  const openIdx = source.indexOf(open, eq === -1 ? at : eq)
  if (openIdx === -1) return null
  const closeIdx = findMatching(source, openIdx, open, close)
  if (closeIdx === -1) return null
  return source.slice(openIdx + 1, closeIdx)
}

/*
 * Top-level `key: value` entries of an object body (outer braces already
 * stripped). Values keep their raw text so nested arrays/objects can be
 * parsed by the caller.
 */
function topLevelEntries(body) {
  const entries = []
  let i = 0
  while (i < body.length) {
    i = skipSpace(body, i)
    while (body[i] === "," || body[i] === ";") i = skipSpace(body, i + 1)
    if (i >= body.length) break

    let key = null
    const quoted = parseStringAt(body, i)
    if (quoted && (body[skipSpace(body, quoted.end)] === ":")) {
      key = quoted.value
      i = quoted.end
    } else {
      const ident = /^[A-Za-z_$][\w$-]*/.exec(body.slice(i))
      if (!ident) { i++; continue }
      key = ident[0]
      i += ident[0].length
    }
    i = skipSpace(body, i)
    if (body[i] !== ":") continue
    i = skipSpace(body, i + 1)

    const start = i
    let end
    if (body[i] === "{" || body[i] === "[") {
      const close = body[i] === "{" ? "}" : "]"
      const match = findMatching(body, i, body[i], close)
      end = match === -1 ? body.length : match + 1
    } else if (body[i] === '"' || body[i] === "'" || body[i] === "`") {
      end = skipString(body, i)
    } else {
      let depth = 0
      end = i
      while (end < body.length) {
        const commented = skipComment(body, end)
        if (commented !== -1) { end = commented; continue }
        const ch = body[end]
        if (ch === '"' || ch === "'" || ch === "`") { end = skipString(body, end); continue }
        if (ch === "{" || ch === "[" || ch === "(") depth++
        else if (ch === "," && depth === 0) break
        else if (ch === "}" || ch === "]" || ch === ")") { if (depth === 0) break; depth-- }
        end++
      }
    }
    entries.push({ key, value: body.slice(start, end) })
    i = end
  }
  return entries
}

function stringLiterals(text) {
  const values = []
  let i = 0
  while (i < text.length) {
    const commented = skipComment(text, i)
    if (commented !== -1) { i = commented; continue }
    const ch = text[i]
    if (ch === '"' || ch === "'" || ch === "`") {
      const parsed = parseStringAt(text, i)
      if (parsed) { values.push(parsed.value); i = parsed.end; continue }
    }
    i++
  }
  return values
}

/* Record<category, string[]> maps (WHEN_TO_USE, GENERIC_A11Y, …). */
function parseStringArrayMap(source, constName) {
  const body = blockAfter(source, constName)
  if (!body) return {}
  const map = {}
  for (const { key, value } of topLevelEntries(body)) {
    if (value.trimStart().startsWith("[")) map[key] = stringLiterals(value)
  }
  return map
}

/* Record<category, { keys, action }[]> (GENERIC_KEYBOARD). */
function parseKeyboardMap(source, constName) {
  const body = blockAfter(source, constName)
  if (!body) return {}
  const map = {}
  for (const { key, value } of topLevelEntries(body)) {
    const keys = [...value.matchAll(/keys\s*:\s*"((?:\\.|[^"\\])*)"/g)].map((m) => unescapeJsString(m[1]))
    const actions = [...value.matchAll(/action\s*:\s*"((?:\\.|[^"\\])*)"/g)].map((m) => unescapeJsString(m[1]))
    map[key] = keys.map((k, idx) => ({ keys: k, action: actions[idx] ?? "" })).filter((row) => row.keys)
  }
  return map
}

function parseFields(objectBody) {
  const fields = {}
  for (const { key, value } of topLevelEntries(objectBody)) {
    const parsed = parseStringAt(value, 0)
    if (parsed) fields[key] = parsed.value
  }
  return fields
}

function objectsInArray(arrayText) {
  const objects = []
  let i = 0
  while (i < arrayText.length) {
    const commented = skipComment(arrayText, i)
    if (commented !== -1) { i = commented; continue }
    const ch = arrayText[i]
    if (ch === '"' || ch === "'" || ch === "`") { i = skipString(arrayText, i); continue }
    if (ch === "{") {
      const close = findMatching(arrayText, i, "{", "}")
      if (close === -1) break
      objects.push(arrayText.slice(i + 1, close))
      i = close + 1
      continue
    }
    i++
  }
  return objects
}

function stringArrayOf(valueText) {
  return valueText.trimStart().startsWith("[") ? stringLiterals(valueText) : []
}

function keyboardRowsOf(valueText) {
  const keys = [...valueText.matchAll(/keys\s*:\s*"((?:\\.|[^"\\])*)"/g)].map((m) => unescapeJsString(m[1]))
  const actions = [...valueText.matchAll(/action\s*:\s*"((?:\\.|[^"\\])*)"/g)].map((m) => unescapeJsString(m[1]))
  return keys.map((k, idx) => ({ keys: k, action: actions[idx] ?? "" })).filter((row) => row.keys)
}

/* Curated per-slug docs from CURATED_DOCS; {} when the file/map is absent. */
function parseCuratedDocs(source) {
  const body = blockAfter(source, "const CURATED_DOCS")
  if (!body) return {}
  const docs = {}
  for (const { key: slug, value } of topLevelEntries(body)) {
    const inner = value.trimStart().startsWith("{") ? value.slice(value.indexOf("{") + 1, value.lastIndexOf("}")) : value
    const doc = {}
    for (const { key, value: fieldValue } of topLevelEntries(inner)) {
      if (key === "api" && fieldValue.trimStart().startsWith("[")) {
        doc.api = objectsInArray(fieldValue)
          .map((obj) => parseFields(obj))
          .filter((row) => row.prop && (row.type || row.description))
      } else if (key === "keyboard") {
        doc.keyboard = keyboardRowsOf(fieldValue)
      } else if (["whenToUse", "whenNotToUse", "a11y", "motion", "responsive"].includes(key)) {
        doc[key] = stringArrayOf(fieldValue)
      }
    }
    docs[slug] = doc
  }
  return docs
}

/* ------------------------------------------------------------------ */
/* Catalog + demo enumeration                                         */
/* ------------------------------------------------------------------ */

function titleize(slug) {
  return slug
    .split("-")
    .map((word) => ACRONYMS[word] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ")
}

function inferCategory(slug) {
  if (SUPPLEMENTAL_CATEGORIES[slug]) return SUPPLEMENTAL_CATEGORIES[slug]
  if (/(chart|gauge|heatmap|sparkline|treemap|gantt|sunburst)/.test(slug)) return "Data display"
  return "Core"
}

function parseCatalog(source) {
  const pattern =
    /^\s*(?:"((?:\\.|[^"\\])*)"|([A-Za-z_$][\w$-]*)):\s*\{\s*title:\s*"((?:\\.|[^"\\])*)"\s*,\s*description:\s*"((?:\\.|[^"\\])*)"\s*,\s*category:\s*"((?:\\.|[^"\\])*)"\s*\}/gm
  const entries = []
  const seen = new Set()
  for (const match of source.matchAll(pattern)) {
    const slug = unescapeJsString(match[1] ?? match[2] ?? "")
    if (!slug || seen.has(slug)) continue
    seen.add(slug)
    entries.push({
      slug,
      title: unescapeJsString(match[3]),
      description: unescapeJsString(match[4]),
      category: unescapeJsString(match[5]),
      supplemental: false,
    })
  }
  return entries
}

function demoSlugs() {
  if (!existsSync(DEMOS_DIR)) return []
  return readdirSync(DEMOS_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .filter((slug) => existsSync(join(DEMOS_DIR, slug, "examples", `${slug}.tsx`)))
    .sort()
}

/* ------------------------------------------------------------------ */
/* Usage snippet from a demo source                                   */
/* ------------------------------------------------------------------ */

/*
 * Does this specifier import the component `slug`? Accepts the public
 * registry form, the workspace form, and the package-tree relative form;
 * the emitted snippet always uses the public @/components/ui/<slug>.
 */
function isComponentSpecifier(specifier, slug) {
  if (specifier === `@/components/ui/${slug}`) return true
  if (specifier === `@kumi/ui/${slug}`) return true
  const relative = /^(?:\.\.\/)+(?:[^/]+\/)?([^/]+)(?:\/\1)?$/.exec(specifier)
  return relative !== null && relative[1] === slug
}

function usageSnippet(slug, source) {
  const gaps = []

  /* Component import lines, collapsed to one line with the canonical path. */
  const importLines = []
  for (const match of source.matchAll(/import[\s\S]*?from\s+"([^"]+)"\s*;?/g)) {
    if (!isComponentSpecifier(match[1], slug)) continue
    const collapsed = match[0]
      .replace(/from\s+"[^"]+"/, `from "@/components/ui/${slug}"`)
      .replace(/\s+/g, " ")
      .replace(/,\s*}/g, " }")
      .replace(/;\s*$/, "")
      .trim()
    if (!importLines.includes(collapsed)) importLines.push(collapsed)
  }
  if (importLines.length === 0) gaps.push("no component import")

  const lines = source.split(/\r?\n/)
  const fnStart = lines.findIndex((line) => /^\s*export\s+default\b/.test(line))
  let fnLines
  if (fnStart === -1) {
    gaps.push("no default export")
    fnLines = lines.filter((line) => !/^\s*import\b/.test(line))
  } else {
    fnLines = lines.slice(fnStart)
  }
  while (fnLines.length && fnLines[fnLines.length - 1].trim() === "") fnLines.pop()

  /* Keep short functions whole (~28 lines); only long ones are trimmed,
     since cutting a 31-line demo mid-JSX saves nothing worth breaking. */
  if (fnLines.length > MAX_FUNCTION_LINES + 8) {
    const closing = fnLines.slice(-2).filter((line) => /^\s*[})]\s*$/.test(line))
    fnLines = [
      ...fnLines.slice(0, MAX_FUNCTION_LINES - 3),
      "    // …",
      ...(closing.length ? closing : ["  )", "}"]),
    ]
  }

  const snippet = [...importLines, ...(importLines.length && fnLines.length ? [""] : []), ...fnLines].join("\n")
  return { snippet, gaps }
}

/* ------------------------------------------------------------------ */
/* MDX text helpers                                                   */
/* ------------------------------------------------------------------ */

function cleanText(text) {
  return String(text ?? "").replace(/\s+/g, " ").trim()
}

/* Prose-safe text: no raw <tag>, {expression}, or fence breakers. */
function escapeMdx(text) {
  return cleanText(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\{/g, "\\{")
    .replace(/\}/g, "\\}")
    .replace(/\[/g, "\\[")
    .replace(/\]/g, "\\]")
    .replace(/`/g, "\\`")
    .replace(/\*/g, "\\*")
}

function codeSpan(text) {
  return `\`${cleanText(text).replace(/`/g, "\\`")}\``
}

function bullets(lines) {
  return lines.map((line) => `- ${line}`).join("\n")
}

function textBullets(lines) {
  return bullets((lines ?? []).map((line) => escapeMdx(line)).filter(Boolean))
}

function siblingsFor(entry, entries) {
  const inCategory = entries.filter((e) => e.category === entry.category)
  const selfAt = inCategory.findIndex((e) => e.slug === entry.slug)
  const ordered = inCategory.filter((e) => e.slug !== entry.slug)
  const picked = []
  if (selfAt !== -1 && ordered.length >= 2) {
    for (let step = 1; picked.length < 2 && step <= ordered.length; step++) {
      picked.push(inCategory[(selfAt + step) % inCategory.length])
    }
  } else {
    picked.push(...ordered.slice(0, 2))
  }
  for (const other of entries) {
    if (picked.length >= 2) break
    if (other.slug !== entry.slug && !picked.includes(other)) picked.push(other)
  }
  return picked.slice(0, 2)
}

/* ------------------------------------------------------------------ */
/* Guide assembly                                                     */
/* ------------------------------------------------------------------ */

function apiBullets(entry, curated) {
  const api = curated?.api?.length ? curated.api : null
  if (!api) {
    return [
      `- \`className\` — string. Additional classes merged onto the root element.`,
      `- \`children\` — ReactNode. Content rendered inside the component, where it accepts children.`,
      `- Native props — standard HTML attributes for the underlying element (such as \`id\`, \`aria-label\`, and event handlers) are forwarded where the component renders a native element.`,
    ].join("\n")
  }
  return api
    .map((row) => {
      const type = cleanText(row.type)
      const description = cleanText(row.description)
      const head = type ? `${escapeMdx(type)}.` : ""
      const tail = cleanText(row.default) ? ` Defaults to ${codeSpan(row.default)}.` : ""
      const body = [head, escapeMdx(description)].filter(Boolean).join(" ")
      return `- ${codeSpan(row.prop)} — ${body}${tail}`
    })
    .join("\n")
}

function accessibilityBullets(entry, curated, generic) {
  const lines = [...(curated?.a11y?.length ? curated.a11y : generic?.length ? generic : FALLBACK_A11Y)]
  const joined = lines.join(" ").toLowerCase()
  if (!joined.includes("focus")) {
    lines.push("Interactive elements keep a visible focus-visible ring — it is never removed.")
  }
  if (!joined.includes("aria")) {
    lines.push("Icon-only controls carry an aria-label, and state is never conveyed by color alone.")
  }
  const keyboard = curated?.keyboard?.length ? curated.keyboard : genericKeyboardFor(entry.category)
  const rendered = lines.map((line) => escapeMdx(line)).filter(Boolean)
  if (keyboard?.length) {
    const summary = keyboard.map((row) => `${codeSpan(row.keys)} — ${escapeMdx(row.action)}`).join("; ")
    rendered.push(`Keyboard: ${summary}.`)
  }
  return bullets(rendered)
}

let GENERIC_KEYBOARD = {}
function genericKeyboardFor(category) {
  return GENERIC_KEYBOARD[category]
}

function motionBullets(curated, generic) {
  const lines = [...(curated?.motion?.length ? curated.motion : generic?.length ? generic : FALLBACK_MOTION)]
  if (!lines.join(" ").toLowerCase().includes("reduced-motion")) {
    lines.push("prefers-reduced-motion is honoured globally, so motion collapses for users who request it.")
  }
  if (!lines.join(" ").toLowerCase().includes("spring")) {
    lines.push("Transitions are eased tweens only — never spring physics.")
  }
  return textBullets(lines)
}

function buildGuide(entry, doc, genericMaps, entries) {
  const { slug, title, description, category } = entry
  const curated = doc.curated[slug]
  const whenToUse = curated?.whenToUse?.length ? curated.whenToUse : genericMaps.whenToUse[category]?.length ? genericMaps.whenToUse[category] : FALLBACK_WHEN_TO_USE
  const whenNotToUse = curated?.whenNotToUse?.length ? curated.whenNotToUse : genericMaps.whenNotToUse[category]?.length ? genericMaps.whenNotToUse[category] : FALLBACK_WHEN_NOT_TO_USE

  const descriptionText = escapeMdx(description.endsWith(".") || description.endsWith("!") || description.endsWith("?") ? description : `${description}.`)
  const context = CATEGORY_CONTEXT[category] ?? `It sits in Kumi's ${category} category.`
  const intro = `${descriptionText} ${escapeMdx(context)}`

  let snippet = doc.snippets.get(slug) ?? ""
  if (!snippet) snippet = `import { ${title.replace(/\s+/g, "")} } from "@/components/ui/${slug}"`
  const fence = snippet.includes("```") ? "````" : "```"

  const related = siblingsFor(entry, entries)
    .map((sibling) => `- [${codeSpan(sibling.slug)}](#/docs/${sibling.slug}) — ${escapeMdx(sibling.title)}`)
    .join("\n")

  return [
    `# ${escapeMdx(title)}`,
    "",
    intro,
    "",
    "## Installation",
    "",
    "```bash",
    `npx shadcn@latest add @kumi/${slug}`,
    "```",
    "",
    "## Usage",
    "",
    `${fence}tsx`,
    snippet,
    fence,
    "",
    "## API",
    "",
    apiBullets(entry, curated),
    "",
    "## Accessibility",
    "",
    accessibilityBullets(entry, curated, genericMaps.a11y[category]),
    "",
    "## Motion",
    "",
    motionBullets(curated, genericMaps.motion[category]),
    "",
    "## When to use",
    "",
    textBullets(whenToUse),
    "",
    "## When not to use",
    "",
    textBullets(whenNotToUse),
    "",
    "## Related",
    "",
    related,
    "",
  ].join("\n")
}

/* ------------------------------------------------------------------ */
/* Main                                                               */
/* ------------------------------------------------------------------ */

if (!existsSync(CATALOG_PATH)) {
  console.error(`catalog not found at ${CATALOG_PATH}`)
  process.exit(1)
}

const catalogSource = readFileSync(CATALOG_PATH, "utf8")
const entries = parseCatalog(catalogSource)
const catalogCount = entries.length

const demoFiles = demoSlugs()
for (const slug of demoFiles) {
  if (!entries.some((entry) => entry.slug === slug)) {
    const title = titleize(slug)
    entries.push({
      slug,
      title,
      description: `Kumi ${title} component.`,
      category: inferCategory(slug),
      supplemental: true,
    })
  }
}
const supplementalCount = entries.length - catalogCount

let whenToUseMap = {}
let whenNotToUseMap = {}
let a11yMap = {}
let motionMap = {}
let curatedDocs = {}
if (existsSync(DOCS_DATA_PATH)) {
  const docsSource = readFileSync(DOCS_DATA_PATH, "utf8")
  whenToUseMap = parseStringArrayMap(docsSource, "const WHEN_TO_USE")
  whenNotToUseMap = parseStringArrayMap(docsSource, "const WHEN_NOT_TO_USE")
  a11yMap = parseStringArrayMap(docsSource, "const GENERIC_A11Y")
  motionMap = parseStringArrayMap(docsSource, "const GENERIC_MOTION")
  GENERIC_KEYBOARD = parseKeyboardMap(docsSource, "const GENERIC_KEYBOARD")
  curatedDocs = parseCuratedDocs(docsSource)
}

mkdirSync(MDX_DIR, { recursive: true })

const snippets = new Map()
const parseGaps = []
const skippedHandWritten = []
const skippedMissingDemo = []
let generated = 0

for (const entry of entries) {
  mkdirSync(join(MDX_DIR, entry.slug, "docs"), { recursive: true })
  const mdxPath = join(MDX_DIR, entry.slug, "docs", `${entry.slug}.mdx`)
  if (existsSync(mdxPath)) {
    const existing = readFileSync(mdxPath, "utf8")
    if (existing.length > HAND_WRITTEN_MIN_CHARS) {
      skippedHandWritten.push(entry.slug)
      continue
    }
  }

  const demoPath = join(DEMOS_DIR, entry.slug, "examples", `${entry.slug}.tsx`)
  if (!existsSync(demoPath)) {
    skippedMissingDemo.push(entry.slug)
    continue
  }

  const { snippet, gaps } = usageSnippet(entry.slug, readFileSync(demoPath, "utf8"))
  snippets.set(entry.slug, snippet)
  for (const gap of gaps) parseGaps.push(`${entry.slug}: ${gap}`)

  const guide = buildGuide(
    entry,
    { curated: curatedDocs, snippets },
    { whenToUse: whenToUseMap, whenNotToUse: whenNotToUseMap, a11y: a11yMap, motion: motionMap },
    entries,
  )
  writeFileSync(mdxPath, guide)
  generated++
}

const totalMdx = readdirSync(MDX_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .filter((entry) => existsSync(join(MDX_DIR, entry.name, "docs", `${entry.name}.mdx`))).length
console.log(
  `MDX guides · ${generated} generated, ${skippedHandWritten.length} skipped (hand-written >${HAND_WRITTEN_MIN_CHARS} chars), ${skippedMissingDemo.length} skipped (demo missing)`,
)
console.log(`Entries · ${catalogCount} from catalog.ts, ${supplementalCount} supplemental from demos/ · ${totalMdx} .mdx files in ${relative(ROOT, MDX_DIR).split(sep).join("/")}`)
if (skippedMissingDemo.length) console.log(`Missing demos: ${skippedMissingDemo.join(", ")}`)
if (parseGaps.length) console.log(`Parse gaps (${parseGaps.length}): ${parseGaps.slice(0, 20).join("; ")}${parseGaps.length > 20 ? "; …" : ""}`)
