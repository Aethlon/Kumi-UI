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

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const PUBLIC = join(ROOT, "public")
const SITE = "https://kumi.aethlon.xyz"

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
      name: "@kumi/ui",
      version: "0.1.0",
      license: "MIT",
      description:
        "Matte, borderless, motion-first React component library on Base UI with a shadcn-compatible registry.",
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
const urls = [
  `${SITE}/`,
  `${SITE}/components`,
  `${SITE}/docs`,
  `${SITE}/tokens`,
  `${SITE}/installation`,
  `${SITE}/theming`,
  `${SITE}/create`,
  `${SITE}/agents`,
  ...components.map((c) => `${SITE}/components/${c.name}`),
]
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...urls.map((u) => `  <url><loc>${u.replace(/&/g, "&amp;")}</loc></url>`),
  "</urlset>",
  "",
].join("\n")
writeFileSync(join(PUBLIC, "sitemap.xml"), sitemap)

/* ---------------------------------------------------------------- robots -- */
writeFileSync(
  join(PUBLIC, "robots.txt"),
  [
    "User-agent: *",
    "Allow: /",
    "",
    "User-agent: GPTBot",
    "Allow: /",
    "",
    `Sitemap: ${SITE}/sitemap.xml`,
    `# Agent index: ${SITE}/llms.txt`,
    `# Full reference: ${SITE}/llms-full.txt`,
    `# Catalog: ${SITE}/api/components.json`,
    "",
  ].join("\n"),
)

console.log(
  `agent artifacts · components=${components.length} guides=${guides.length} mirror=/m/*.md catalogs=/api/*.json sitemap+robots written`,
)
