/*
 * Builds public/llms.txt from registry.json, so AI tools can discover
 * every Kumi component (following the llmstxt.org convention).
 *
 * Run: node scripts/build-llms.mjs
 * (npm run registry runs this last, after build-registry + shadcn build)
 *
 * registry.json must exist first: node scripts/build-registry.mjs
 */

import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const REGISTRY_PATH = join(ROOT, "registry.json")
const PUBLIC_DIR = join(ROOT, "public")
const REGISTRY_BASE = "https://aethlon.github.io/Kumi-UI/r/"
const DESIGN_GUIDE_URL =
  "https://github.com/Aethlon/Kumi-UI/blob/main/DESIGN-GUIDE.md"

if (!existsSync(REGISTRY_PATH)) {
  console.error(
    "registry.json not found. Run `node scripts/build-registry.mjs` first, then re-run this script.",
  )
  process.exit(1)
}

const registry = JSON.parse(readFileSync(REGISTRY_PATH, "utf8"))
const homepage =
  registry.homepage ?? "https://aethlon.github.io/Kumi-UI"
const items = [...(registry.items ?? [])].sort((a, b) =>
  a.name.localeCompare(b.name),
)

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
  const title = item.title ?? item.name
  const description = (item.description ?? "").replace(/\s+/g, " ").trim()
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
