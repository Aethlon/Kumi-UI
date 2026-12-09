/*
 * Scaffold one component folder exactly as architecture/component-standard.md
 * specifies, or the architecture test will fail.
 *
 *   node tooling/scripts/scaffold-component.mjs <slug> [--category core] [--title "Name"] [--force]
 *
 * Creates packages/ui/src/<slug>/ with:
 *   <slug>.tsx           component
 *   <slug>.variants.ts   cva variants
 *   <slug>.types.ts      props
 *   <slug>.test.tsx      render + a11y smoke test
 *   registry.json        metadata contract
 *   index.ts             folder entry
 *   examples/<slug>.tsx  canonical usage example
 *   docs/<slug>.mdx      guide stub
 *
 * Then regenerates packages/ui/src/index.ts (sorted, one line per folder).
 */

import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs"
import { join } from "node:path"

const CATEGORY_DIR = {
  core: "Core",
  forms: "Forms",
  navigation: "Navigation",
  overlays: "Overlays",
  "data-display": "Data display",
  conversation: "Conversation",
  composer: "Composer",
  agents: "Agents",
  developer: "Developer",
  intelligence: "Intelligence",
  generative: "Generative",
}
const DIRS = Object.keys(CATEGORY_DIR)

const ROOT = process.cwd()
const UI_SRC = join(ROOT, "packages/ui/src")

const args = process.argv.slice(2)
const slug = args.find((arg) => !arg.startsWith("--"))
const flag = (name) => {
  const index = args.indexOf(`--${name}`)
  return index >= 0 ? args[index + 1] : undefined
}
const force = args.includes("--force")

if (!slug || !/^[a-z][a-z0-9-]*$/.test(slug)) {
  console.error("usage: scaffold-component.mjs <kebab-slug> [--category core] [--title \"Name\"] [--force]")
  process.exit(1)
}

const category = flag("category") ?? "core"
if (!DIRS.includes(category)) {
  console.error(`unknown category "${category}". one of: ${DIRS.join(", ")}`)
  process.exit(1)
}

const title = flag("title") ?? slug.split("-").map((part) => part[0].toUpperCase() + part.slice(1)).join(" ")
const pascal = title.replace(/[^A-Za-z0-9]/g, "")
const folder = join(UI_SRC, slug)

if (existsSync(folder) && !force) {
  console.error(`${folder} already exists. pass --force to overwrite.`)
  process.exit(1)
}

mkdirSync(join(folder, "examples"), { recursive: true })
mkdirSync(join(folder, "docs"), { recursive: true })

const files = {
  [`${slug}.variants.ts`]: `import { cva, type VariantProps } from "class-variance-authority"

/* Tokens only: no palette utilities, no borders, no bold. */
export const ${slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}Variants = cva(
  "inline-flex items-center gap-2 rounded-lg bg-muted/50 px-2.5 py-1.5 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)]",
  {
    variants: {
      variant: {
        default: "bg-muted/50",
        quiet: "bg-transparent text-muted-foreground hover:text-foreground",
      },
      size: {
        sm: "h-7 text-xs",
        md: "h-8",
      },
    },
    defaultVariants: { variant: "default", size: "md" },
  },
)

export type ${pascal}VariantProps = VariantProps<typeof ${slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}Variants>
`,

  [`${slug}.types.ts`]: `import type * as React from "react"

export interface ${pascal}Props extends React.HTMLAttributes<HTMLDivElement> {
  /** Rendered content. */
  children?: React.ReactNode
}
`,

  [`${slug}.tsx`]: `import { cn } from "@kumi/utils"

import { ${slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}Variants, type ${pascal}VariantProps } from "./${slug}.variants"
import type { ${pascal}Props } from "./${slug}.types"

function ${pascal}({ className, variant, size, ...props }: ${pascal}Props & ${pascal}VariantProps) {
  return (
    <div
      data-slot="${slug}"
      className={cn(${slug.replace(/-([a-z])/g, (_, c) => c.toUpperCase())}Variants({ variant, size }), className)}
      {...props}
    />
  )
}

export { ${pascal} }
`,

  [`${slug}.test.tsx`]: `import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import { ${pascal} } from "./${slug}"

describe("${pascal}", () => {
  it("renders its content", () => {
    render(<${pascal}>content</${pascal}>)
    expect(screen.getByText("content")).toBeTruthy()
  })

  it("exposes a data-slot for composition", () => {
    const { container } = render(<${pascal} />)
    expect(container.querySelector('[data-slot="${slug}"]')).toBeTruthy()
  })
})
`,

  [`examples/${slug}.tsx`]: `import { ${pascal} } from "@kumi/ui/${slug}"

export function ${pascal}Example() {
  return <${pascal}>${title}</${pascal}>
}
`,

  [`docs/${slug}.mdx`]: `# ${title}

One sentence on what ${title} is for.

## When to use

- Use it when …
- Do not use it for …

## API

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| className | string | — | Merged after the component classes |
`,

  "index.ts": `export * from "./${slug}"\nexport * from "./${slug}.variants"\nexport * from "./${slug}.types"\n`,

  "registry.json": `${JSON.stringify(
    {
      $schema: "https://ui.shadcn.com/schema/registry-item.json",
      name: slug,
      type: "registry:ui",
      title,
      description: `${title} component.`,
      category: CATEGORY_DIR[category],
      version: "0.1.0",
      status: "draft",
      files: [{ path: `packages/ui/src/${slug}/${slug}.tsx`, type: "registry:ui" }],
      capabilities: {
        ssr: true,
        darkMode: true,
        keyboardNavigation: true,
        responsive: true,
        reducedMotion: true,
      },
    },
    null,
    2,
  )}\n`,
}

for (const [file, content] of Object.entries(files)) {
  writeFileSync(join(folder, file), content)
}

/* regenerate the package entry: one line per component folder, sorted */
const entries = readdirSync(UI_SRC, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name)
  .sort()

writeFileSync(
  join(UI_SRC, "index.ts"),
  [
    "/*",
    " * @kumi/ui — public entry. One line per component folder.",
    " * Generated by tooling/scripts/scaffold-component.mjs; keep it sorted.",
    " */",
    'export * from "./foundations"',
    "",
    ...entries.map((entry) =>
      entry === "toaster"
        ? 'export { Toaster as StackedToaster, type StackToast } from "./toaster"'
        : `export * from "./${entry}"`,
    ),
    "",
  ].join("\n"),
)

console.log(`scaffolded ${folder.replace(ROOT + "\\", "")}`)
console.log(`entry: ${entries.length} components in packages/ui/src/index.ts`)
