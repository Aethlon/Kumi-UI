/*
 * Agent artifacts: static, machine-readable views of the library so AI agents
 * and crawlers can read everything without executing the SPA.
 *
 * Writes into public/ (served at the site root, then copied into dist/):
 *   llms.txt              short index (owned by build-llms.mjs; left alone)
 *   llms-full.txt         every component + its guide summary in one file
 *   api/components.json   structured catalog with metadata
 *   api/registry.json     copy of the shadcn registry manifest
 *   m/<slug>.md           markdown mirror of every MDX guide
 *   sitemap.xml           all crawlable URLs
 *   robots.txt            crawl policy + pointers
 */

import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  statSync,
  writeFileSync,
} from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const PUBLIC = join(ROOT, "public")
const SITE = "https://kumi.aethlon.xyz"
const GITHUB_REPO = "https://github.com/Aethlon/Kumi-UI"
const PACKAGE_VERSION = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version

/* One-paragraph definition answer engines can quote verbatim. Keep it
   truthful and in sync with the meta description in apps/docs/index.html;
   the component count is interpolated from the parsed catalog. */
function kumiDefinition(componentCount) {
  return `Kumi (@aethlon/kumi-ui) is an MIT-licensed, matte and borderless React 19 component library by Aethlon, built on Base UI primitives and distributed through a shadcn-compatible registry at ${SITE}/r/{name}.json. It combines design tokens with dark and light themes, accessible interactive components, live demos and documentation at ${SITE}, and the catalog currently lists ${componentCount} components.`
}

function entryPoints() {
  return {
    home: `${SITE}/`,
    docs: `${SITE}/docs`,
    components: `${SITE}/components`,
    pages: `${SITE}/pages`,
    request: `${SITE}/pages/request`,
    tokens: `${SITE}/tokens`,
    agents: `${SITE}/agents`,
    installation: `${SITE}/installation`,
    theming: `${SITE}/theming`,
    create: `${SITE}/create`,
    registry: `${SITE}/r/{name}.json`,
    apiCatalog: `${SITE}/api/components.json`,
    llms: `${SITE}/llms.txt`,
    llmsFull: `${SITE}/llms-full.txt`,
    github: GITHUB_REPO,
  }
}

const read = (p) => (existsSync(p) ? readFileSync(p, "utf8") : "")

/* ---------------------------------------------------------------- catalog -- */
const DOCS = existsSync(join(ROOT, "apps/docs/src")) ? join(ROOT, "apps/docs/src") : join(ROOT, "src/docs")
const catalogSource = read(join(DOCS, "catalog.ts"))
const catalog = new Map()
const ENTRY = /^\s{2}(?:"([^"]+)"|([a-z][\w-]*)):\s*\{\s*title:\s*"((?:[^"\\]|\\.)*)",\s*description:\s*"((?:[^"\\]|\\.)*)",\s*category:\s*"([^"]+)"/gm
for (const m of catalogSource.matchAll(ENTRY)) {
  const slug = m[1] ?? m[2]
  catalog.set(slug, {
    title: m[3].replace(/\\"/g, '"'),
    description: m[4].replace(/\\"/g, '"'),
    category: m[5],
  })
}

/* ------------------------------------------------- curated variants/API -- */
const docsSource = read(join(DOCS, "componentDocsData.ts"))
const variantsBySlug = new Map()
for (const m of docsSource.matchAll(/"?([\w-]+)"?:\s*\{[\s\S]*?variants:\s*\[([^\]]*)\]/g)) {
  const list = m[2]
    .split(",")
    .map((s) => s.trim().replace(/^"|"$/g, ""))
    .filter(Boolean)
  if (list.length) variantsBySlug.set(m[1], list)
}

/* -------------------------------------------------------------------- mdx -- */
/* Guides live in packages/ui/src/<slug>/docs/<slug>.mdx */
const UI_DIR = join(ROOT, "packages/ui/src")
const guides = readdirSync(UI_DIR, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .filter((slug) => existsSync(join(UI_DIR, slug, "docs", `${slug}.mdx`)))
  .map((slug) => ({ slug, content: read(join(UI_DIR, slug, "docs", `${slug}.mdx`)) }))

mkdirSync(join(PUBLIC, "api"), { recursive: true })
mkdirSync(join(PUBLIC, "m"), { recursive: true })

/* --------------------------------------------------------- markdown mirrors */
for (const guide of guides) {
  writeFileSync(join(PUBLIC, "m", `${guide.slug}.md`), guide.content)
}

/* ------------------------------------------------------- components.json -- */
const components = [...catalog.entries()]
  .sort((a, b) => a[1].title.localeCompare(b[1].title))
  .map(([slug, meta]) => ({
    name: slug,
    title: meta.title,
    description: meta.description,
    category: meta.category,
    variants: variantsBySlug.get(slug) ?? [],
    status: "stable",
    tags: [meta.category.toLowerCase().replace(/\s+/g, "-"), "kumi", "base-ui"],
    dependencies: ["@base-ui/react"],
    registry: `${SITE}/r/${slug}.json`,
    docs: `${SITE}/components/${slug}`,
    guide: `${SITE}/m/${slug}.md`,
    example: `${SITE}/components/${slug}`,
    capabilities: {
      ssr: true,
      darkMode: true,
      keyboardNavigation: true,
      responsive: true,
      reducedMotion: true,
    },
  }))

writeFileSync(
  join(PUBLIC, "api/components.json"),
  `${JSON.stringify(
    {
      name: "@aethlon/kumi-ui",
      version: PACKAGE_VERSION,
      license: "MIT",
      description:
        "Matte, borderless, motion-first React component library on Base UI with a shadcn-compatible registry.",
      definition: kumiDefinition(components.length),
      entryPoints: entryPoints(),
      site: SITE,
      llms: `${SITE}/llms.txt`,
      llmsFull: `${SITE}/llms-full.txt`,
      registryBase: `${SITE}/r/{name}.json`,
      install: "npx shadcn@latest add @kumi/<name>",
      total: components.length,
      components,
    },
    null,
    2,
  )}\n`,
)

/* ------------------------------------------------------------ registry ---- */
const registryPath = join(ROOT, "registry.json")
if (existsSync(registryPath)) {
  writeFileSync(join(PUBLIC, "api/registry.json"), read(registryPath))
}

/* ------------------------------------------------------------ llms-full --- */
const lines = [
  "# kumi. UI — full component reference",
  "",
  "> Matte, borderless, motion-first React components on Base UI. MIT. Install with the shadcn registry.",
  "",
  `Site: ${SITE}`,
  `Catalog JSON: ${SITE}/api/components.json`,
  `Registry: ${SITE}/r/{name}.json`,
  `Install: npx shadcn@latest add @kumi/<name>`,
  `Total: ${components.length} components`,
  "",
  "## What is Kumi",
  "",
  kumiDefinition(components.length),
  "",
  "## Entry points",
  "",
  `- Docs: ${SITE}/docs`,
  `- Components: ${SITE}/components`,
  `- Pages (full-page screens): ${SITE}/pages`,
  `- Request a component: ${SITE}/pages/request`,
  `- Tokens: ${SITE}/tokens`,
  `- Agents: ${SITE}/agents`,
  `- Installation: ${SITE}/installation`,
  `- Theming: ${SITE}/theming`,
  `- Create (theme generator): ${SITE}/create`,
  `- Registry (per component): ${SITE}/r/{name}.json`,
  `- API catalog: ${SITE}/api/components.json`,
  `- llms.txt: ${SITE}/llms.txt`,
  `- This file (llms-full.txt): ${SITE}/llms-full.txt`,
  `- GitHub: ${GITHUB_REPO}`,
  "",
]

let currentCategory = ""
for (const c of components) {
  if (c.category !== currentCategory) {
    currentCategory = c.category
    lines.push(`## ${currentCategory}`, "")
  }
  lines.push(`### ${c.title} (\`${c.name}\`)`, "")
  lines.push(c.description)
  lines.push("")
  if (c.variants.length) lines.push(`Variants: ${c.variants.join(", ")}`)
  lines.push(`Install: npx shadcn@latest add @kumi/${c.name}`)
  lines.push(`Source: ${SITE}/r/${c.name}.json`)
  lines.push(`Docs: ${SITE}/m/${c.name}.md`)
  lines.push("")
}

writeFileSync(join(PUBLIC, "llms-full.txt"), lines.join("\n"))

/* --------------------------------------------------------------- sitemap -- */
/* Every public route from apps/docs/src/route.ts: /, /components, every
   /components/<slug>, /pages, every /pages/<slug>, /tokens, /agents, /docs,
   /installation, /theming, /create. Page slugs are parsed from
   pagesCatalog.tsx so a new page (e.g. "request") is listed automatically.
   lastmod is the source file's mtime — never the build date — so the
   sitemap only changes when the underlying source changes. */
const pagesCatalogSource = read(join(DOCS, "pagesCatalog.tsx"))
const pageSlugs = [
  ...new Set(
    [...pagesCatalogSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]).filter(Boolean),
  ),
]

const lastmodCache = new Map()
function lastmodFor(sourcePath) {
  if (!sourcePath) return new Date().toISOString().slice(0, 10)
  if (lastmodCache.has(sourcePath)) return lastmodCache.get(sourcePath)
  let value = null
  try {
    if (existsSync(sourcePath)) {
      value = statSync(sourcePath).mtime.toISOString().slice(0, 10)
    }
  } catch {
    value = null
  }
  if (!value) value = new Date().toISOString().slice(0, 10)
  lastmodCache.set(sourcePath, value)
  return value
}

const INDEX_HTML = join(ROOT, "apps/docs/index.html")
const CATALOG_TS = join(DOCS, "catalog.ts")
const PAGES_CATALOG_TSX = join(DOCS, "pagesCatalog.tsx")
const pageSource = (name) => join(DOCS, "pages", name)

const urlEntries = [
  { path: "/", source: INDEX_HTML },
  { path: "/components", source: CATALOG_TS },
  ...components.map((c) => ({ path: `/components/${c.name}`, source: CATALOG_TS })),
  { path: "/pages", source: PAGES_CATALOG_TSX },
  ...pageSlugs.map((slug) => ({ path: `/pages/${slug}`, source: PAGES_CATALOG_TSX })),
  { path: "/tokens", source: pageSource("Tokens.tsx") },
  { path: "/agents", source: pageSource("AgentGallery.tsx") },
  { path: "/docs", source: pageSource("DocsIndex.tsx") },
  { path: "/installation", source: pageSource("Installation.tsx") },
  { path: "/theming", source: pageSource("Theming.tsx") },
  { path: "/create", source: pageSource("Create.tsx") },
]

const seenPaths = new Set()
const sitemapUrls = []
for (const entry of urlEntries) {
  if (seenPaths.has(entry.path)) continue
  seenPaths.add(entry.path)
  sitemapUrls.push({ loc: `${SITE}${entry.path}`, lastmod: lastmodFor(entry.source) })
}

const xmlEscape = (value) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...sitemapUrls.map(
    (u) =>
      `  <url><loc>${xmlEscape(u.loc)}</loc><lastmod>${u.lastmod}</lastmod></url>`,
  ),
  "</urlset>",
  "",
].join("\n")
writeFileSync(join(PUBLIC, "sitemap.xml"), sitemap)

/* ---------------------------------------------------------------- robots -- */
/* Written here and mirrored by the hand-checked public/robots.txt — keep
   the two identical so running this script never reverts crawl policy.
   AI crawlers are explicitly allowed; there is deliberately no Cloudflare
   managed block (that is disabled separately at the edge). */
const ROBOT_AGENTS = ["*", "GPTBot", "ClaudeBot", "Google-Extended", "PerplexityBot", "CCBot"]
const robotsLines = []
for (const agent of ROBOT_AGENTS) {
  robotsLines.push(`User-agent: ${agent}`, "Allow: /", "")
}
robotsLines.push(
  `Sitemap: ${SITE}/sitemap.xml`,
  `# Agent index: ${SITE}/llms.txt`,
  `# Full reference: ${SITE}/llms-full.txt`,
  `# Catalog: ${SITE}/api/components.json`,
  "",
)
writeFileSync(join(PUBLIC, "robots.txt"), robotsLines.join("\n"))

console.log(
  `agent artifacts · components=${components.length} pages=${pageSlugs.length} guides=${guides.length} mirror=/m/*.md catalogs=/api/*.json sitemapUrls=${sitemapUrls.length} sitemap+robots written`,
)
