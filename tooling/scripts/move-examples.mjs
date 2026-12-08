/*
 * Stage 3 of the packages/ui migration: give every component folder its own
 * example and guide.
 *
 *   apps/docs/src/demos/<slug>.tsx  ->  packages/ui/src/<slug>/examples/<slug>.tsx
 *   apps/docs/src/mdx/<slug>.mdx    ->  packages/ui/src/<slug>/docs/<slug>.mdx
 *   apps/docs/src/playground.ts     ->  packages/ui/src/playground.ts (bridge in docs)
 *
 * Demo imports move with them: `../playground` becomes `@kumi/ui/playground`,
 * which is the same module, now owned by the ui package. Run from repo root:
 *
 *   node tooling/scripts/move-examples.mjs
 */

import { existsSync, mkdirSync, readFileSync, readdirSync, renameSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const ROOT = process.cwd()
const DOCS = join(ROOT, "apps/docs/src")
const UI = join(ROOT, "packages/ui/src")

/* ------------------------------------------------------------ playground -- */

const playgroundSource = readFileSync(join(DOCS, "playground.ts"), "utf8")
writeFileSync(join(UI, "playground.ts"), playgroundSource)
writeFileSync(
  join(DOCS, "playground.ts"),
  `/* Bridge: the playground registry is owned by @kumi/ui so component examples
   can read live values without importing the docs app. */
export * from "@kumi/ui/playground"
`,
)

/* ---------------------------------------------------------------- demos --- */

let demos = 0
for (const file of readdirSync(join(DOCS, "demos")).filter((f) => f.endsWith(".tsx"))) {
  const slug = file.replace(/\.tsx$/, "")
  const from = join(DOCS, "demos", file)
  const dir = join(UI, slug, "examples")
  if (!existsSync(join(UI, slug))) {
    console.warn(`skip demo (no component folder): ${slug}`)
    continue
  }
  mkdirSync(dir, { recursive: true })
  const target = join(dir, file)
  const source = readFileSync(from, "utf8").replaceAll('from "../playground"', 'from "@kumi/ui/playground"')
  writeFileSync(target, source)
  renameSync(from, target)
  demos += 1
}

/* ------------------------------------------------------------------ mdx --- */

let guides = 0
for (const file of readdirSync(join(DOCS, "mdx")).filter((f) => f.endsWith(".mdx"))) {
  const slug = file.replace(/\.mdx$/, "")
  const from = join(DOCS, "mdx", file)
  const dir = join(UI, slug, "docs")
  if (!existsSync(join(UI, slug))) {
    console.warn(`skip guide (no component folder): ${slug}`)
    continue
  }
  mkdirSync(dir, { recursive: true })
  const target = join(dir, file)
  renameSync(from, target)
  guides += 1
}

console.log(`moved ${demos} examples and ${guides} guides into packages/ui/src/<slug>/`)
