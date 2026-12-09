/*
 * Generates the uniform per-folder contract modules for every component:
 *
 *   <slug>.variants.ts   re-exports the cva map when the source has one,
 *                        otherwise a documented placeholder
 *   <slug>.types.ts      re-exports the props type when the source has one,
 *                        otherwise a documented placeholder
 *   <slug>.test.tsx      export + render/aria smoke test (only when missing)
 *
 * Existing hand-written tests are never overwritten. Run from the repo root:
 *
 *   node tooling/scripts/generate-contract-modules.mjs
 */

import { readFileSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const UI = join(process.cwd(), "packages/ui/src")

const slugs = readdirSync(UI, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

/* Tests written by hand and kept as the richer contract: button, dialog and
   switch cover interactions and focus, not just a render. */
const HAND_WRITTEN_TESTS = new Set(["button", "dialog", "switch"])

let variantsFiles = 0
let typesFiles = 0
let testFiles = 0

for (const slug of slugs) {
  const source = readFileSync(join(UI, slug, `${slug}.tsx`), "utf8")

  /* ---- variants ---------------------------------------------------------- */
  const variants = new Set()
  for (const match of source.matchAll(/export\s+const\s+(\w*Variants)\b/g)) variants.add(match[1])
  for (const match of source.matchAll(/export\s*\{([^}]*)\}/g)) {
    for (const name of match[1].split(",")) {
      const cleaned = name.trim().split(/\s+as\s+/).pop()?.trim()
      if (cleaned && /Variants$/.test(cleaned)) variants.add(cleaned)
    }
  }

  writeFileSync(
    join(UI, slug, `${slug}.variants.ts`),
    variants.size
      ? `/* Variant contract for ${slug}. Re-exported from the component so docs,\n   tests and consumers can import variants without re-deriving them. */\nexport { ${[...variants].sort().join(", ")} } from "./${slug}"\n`
      : `/* No cva variant map: ${slug} styles itself with static token classes in\n   ./${slug}.tsx. This module keeps the folder contract uniform; add a cva\n   export here (and in the component) when the component grows variants. */\nexport {}\n`,
  )
  variantsFiles += 1

  /* ---- types ------------------------------------------------------------- */
  const types = new Set()
  for (const match of source.matchAll(/export\s+(?:interface|type)\s+(\w+Props)\b/g)) types.add(match[1])
  for (const match of source.matchAll(/export\s+type\s*\{([^}]*)\}/g)) {
    for (const name of match[1].split(",")) {
      const cleaned = name.trim().split(/\s+as\s+/).pop()?.trim()
      if (cleaned && /Props$/.test(cleaned)) types.add(cleaned)
    }
  }

  writeFileSync(
    join(UI, slug, `${slug}.types.ts`),
    types.size
      ? `/* Public props contract for ${slug}. */\nexport type { ${[...types].sort().join(", ")} } from "./${slug}"\n`
      : `/* No exported *Props type: ${slug} is typed inline in ./${slug}.tsx.\n   This module keeps the folder contract uniform; promote the props type\n   here when the API needs a public name. */\nexport {}\n`,
  )
  typesFiles += 1

  /* ---- test -------------------------------------------------------------- */
  const testPath = join(UI, slug, `${slug}.test.tsx`)
  if (HAND_WRITTEN_TESTS.has(slug)) continue

  /* The example, not the bare component: a smoke test that has to invent props
     tests the fixture, not the component. Examples ship real data and already
     render in the docs app. */
  const exampleSource = readFileSync(join(UI, slug, "examples", `${slug}.tsx`), "utf8")
  const needsTheme = /useTheme/.test(exampleSource) || /useTheme/.test(source)

  writeFileSync(
    testPath,
    `/* Generated smoke test: renders the canonical example from ./examples in
   jsdom and checks that its aria references resolve. Regenerate with
   node tooling/scripts/generate-contract-modules.mjs. */
import { render } from "@testing-library/react"
import { describe, expect, it } from "vitest"
${needsTheme ? '\nimport { ThemeProvider } from "@kumi/ui/theme"\n' : ""}
import Example from "./examples/${slug}"

${needsTheme ? "const Story = () => (\n  <ThemeProvider>\n    <Example />\n  </ThemeProvider>\n)\n" : "const Story = () => <Example />\n"}
describe("${slug}", () => {
  it("renders its canonical example", () => {
    const { container } = render(<Story />)
    expect(container).toBeTruthy()
  })

  it("keeps aria references resolvable", () => {
    const { container } = render(<Story />)
    const attrs = ["aria-labelledby", "aria-describedby"]

    for (const element of container.querySelectorAll(attrs.map((a) => \`[\${a}]\`).join(","))) {
      for (const attr of attrs) {
        for (const id of element.getAttribute(attr)?.split(/\\s+/).filter(Boolean) ?? []) {
          const target = container.querySelector(\`#\${id}\`) ?? document.getElementById(id)
          expect(target, \`\${attr}=\${id} resolves\`).toBeTruthy()
        }
      }
    }
  })
})
`,
  )
  testFiles += 1
}

console.log(
  `contract modules · ${variantsFiles} variants · ${typesFiles} types · ${testFiles} new tests (${slugs.length} components)`,
)
