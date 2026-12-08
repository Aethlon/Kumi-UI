/*
 * Generates the per-folder contract modules that can be derived mechanically:
 *
 *   <slug>.variants.ts  re-exports the component's cva variant map(s)
 *   <slug>.types.ts     re-exports the component's public props type(s)
 *
 * Only components that actually export variants / a props type get a module —
 * most Kumi components use plain class strings, and an empty file would be
 * noise. The architecture test requires the pair only when the source exports
 * them.
 *
 * Run: node tooling/scripts/extract-contract-modules.mjs
 */

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const UI = join(process.cwd(), "packages/ui/src")

const slugs = readdirSync(UI, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

let variantsWritten = 0
let typesWritten = 0

for (const slug of slugs) {
  const source = readFileSync(join(UI, slug, `${slug}.tsx`), "utf8")

  const variants = new Set()
  for (const match of source.matchAll(/export\s+const\s+(\w*Variants)\b/g)) variants.add(match[1])
  for (const match of source.matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const name of match[1].split(",")) {
      const cleaned = name.trim().split(/\s+as\s+/).pop()?.trim()
      if (cleaned && /Variants$/.test(cleaned)) variants.add(cleaned)
    }
  }

  const types = new Set()
  for (const match of source.matchAll(/export\s+(?:interface|type)\s+(\w+Props)\b/g)) types.add(match[1])
  for (const match of source.matchAll(/export\s+type\s*\{([^}]*)\}/g)) {
    for (const name of match[1].split(",")) {
      const cleaned = name.trim().split(/\s+as\s+/).pop()?.trim()
      if (cleaned && /Props$/.test(cleaned)) types.add(cleaned)
    }
  }

  if (variants.size) {
    writeFileSync(
      join(UI, slug, `${slug}.variants.ts`),
      `/* Variant contract for ${slug}. Re-exported from the component so docs,\n   tests and consumers can import variants without re-deriving them. */\nexport { ${[...variants].sort().join(", ")} } from "./${slug}"\n`,
    )
    variantsWritten += 1
  }

  if (types.size) {
    writeFileSync(
      join(UI, slug, `${slug}.types.ts`),
      `/* Public props contract for ${slug}. */\nexport type { ${[...types].sort().join(", ")} } from "./${slug}"\n`,
    )
    typesWritten += 1
  }
}

console.log(`contract modules · ${variantsWritten} variants.ts · ${typesWritten} types.ts · ${slugs.length} components`)
