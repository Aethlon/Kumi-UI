/*
 * Builds public/llms.txt from registry.json, so AI tools can discover
 * every Kumi component (following the llmstxt.org convention).
 *
 * Run: node tooling/scripts/build-llms.mjs   (from the repo root)
 * (npm run registry runs this last, after build-registry + shadcn build)
 *
 * registry.json must exist first: node tooling/scripts/build-registry.mjs
 *
 * Item metadata comes from registry.json (generated from the package
 * sources); packages/ui/src/<slug>/registry.json is the fallback for any
 * item missing a title/description there. This script never reads the
 * src/** bridges.
 */

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const REGISTRY_PATH = join(ROOT, "registry.json")
const PUBLIC_DIR = join(ROOT, "public")
const UI_SRC_DIR = join(ROOT, "packages/ui/src")
const REGISTRY_BASE = "https://kumi.aethlon.xyz/r/"
const DESIGN_GUIDE_URL =
  "https://github.com/Aethlon/Kumi-UI/blob/main/DESIGN-GUIDE.md"

if (!existsSync(REGISTRY_PATH)) {
  console.error(
    "registry.json not found. Run `node tooling/scripts/build-registry.mjs` first, then re-run this script.",
  )
  process.exit(1)
}

const registry = JSON.parse(readFileSync(REGISTRY_PATH, "utf8"))
const homepage =
  registry.homepage ?? "https://kumi.aethlon.xyz"
const items = [...(registry.items ?? [])].sort((a, b) =>
  a.name.localeCompare(b.name),
)

/* slug -> { title, description } from the package sources, used as a
   fallback when a registry.json item is missing either field. */
function packageMetaBySlug() {
  const meta = new Map()
  if (!existsSync(UI_SRC_DIR)) return meta
  for (const entry of readdirSync(UI_SRC_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue
    const metaPath = join(UI_SRC_DIR, entry.name, "registry.json")
    if (!existsSync(metaPath)) continue
    try {
      const parsed = JSON.parse(readFileSync(metaPath, "utf8"))
      meta.set(entry.name, {
        title: parsed.title,
        description: parsed.description,
      })
    } catch {
      /* registry.json values remain authoritative */
    }
  }
  return meta
}

const packageMeta = packageMetaBySlug()

const lines = [
  "# @kumi/ui",
  "",
  "> Matte, monochrome, motion-first React component library built on Base UI primitives with a shadcn-compatible registry. MIT licensed.",
  "",
  "## Documentation",
  "",
  `- [Homepage](${homepage}): Showcase and documentation for @kumi/ui.`,
  `- [Design Guide](${DESIGN_GUIDE_URL}): Design tokens, typography, motion and component rules.`,
  `- [Registry](${REGISTRY_BASE}): Base URL for per-item registry JSON files. Add "@Kumi": "${REGISTRY_BASE}{name}.json" to components.json registries.`,
  "",
  "## Components",
  "",
]

for (const item of items) {
  const fallback = packageMeta.get(item.name) ?? {}
  const title = item.title ?? fallback.title ?? item.name
  const description = (item.description ?? fallback.description ?? "")
    .replace(/\s+/g, " ")
    .trim()
  const url = `${REGISTRY_BASE}${item.name}.json`
  lines.push(
    `- [${title}](${url}): ${description} — install: npx shadcn@latest add @kumi/${item.name}`,
  )
  if (item.dependencies?.length) {
    lines.push(`  - Dependencies: ${item.dependencies.join(", ")}`)
  }
  if (item.registryDependencies?.length) {
    lines.push(
      `  - Registry dependencies: ${item.registryDependencies.join(", ")}`,
    )
  }
}

mkdirSync(PUBLIC_DIR, { recursive: true })
writeFileSync(join(PUBLIC_DIR, "llms.txt"), `${lines.join("\n")}\n`)

console.log(`public/llms.txt written · ${items.length} items`)
