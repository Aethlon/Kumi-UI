import type { ComponentType } from "react"

import {
  CATALOG,
  CATEGORY_ORDER,
  NEW_COMPONENT_GROUPS,
  NEW_COMPONENT_SLUGS,
  type CatalogEntry,
} from "./catalog"

/*
 * Examples are auto-discovered from the component folders
 * (packages/ui/src/<slug>/examples/<slug>.tsx): dropping a file there
 * registers it in the viewer, and its raw source powers the Code tab.
 */

interface DemoModule {
  default: ComponentType
}

/* Literal patterns: Vite statically analyses import.meta.glob, so the glob
   cannot live in a constant. */
const modules = import.meta.glob<DemoModule>(
  "../../../packages/ui/src/*/examples/*.tsx",
  { eager: true },
)
const sources = import.meta.glob<string>("../../../packages/ui/src/*/examples/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
})

/* "../../../packages/ui/src/button/examples/button.tsx" -> "button" */
function demoSlug(path: string): string {
  const parts = path.split("/")
  return parts[parts.length - 3] ?? ""
}

export interface DemoEntry extends CatalogEntry {
  slug: string
  Component: ComponentType
  code: string
}

export const DEMOS: DemoEntry[] = Object.entries(modules)
  .flatMap(([path, mod]) => {
    const slug = demoSlug(path)
    const meta = CATALOG[slug]
    // A registered example without a default export would render as
    // `undefined` and crash the page with React error #130.
    if (!meta || typeof mod.default !== "function") return []
    return [
      {
        slug,
        ...meta,
        Component: mod.default,
        code: sources[path] ?? "",
      },
    ]
  })
  .sort(
    (a, b) =>
      CATEGORY_ORDER.indexOf(a.category) -
        CATEGORY_ORDER.indexOf(b.category) ||
      a.title.localeCompare(b.title),
  )

export const DEMO_BY_SLUG = new Map(DEMOS.map((demo) => [demo.slug, demo]))

export const NEW_DEMOS: DemoEntry[] = DEMOS.filter((demo) =>
  NEW_COMPONENT_SLUGS.has(demo.slug),
)

export function demosByCategory() {
  return CATEGORY_ORDER.map((category) => ({
    category,
    demos: DEMOS.filter((demo) => demo.category === category),
  })).filter((group) => group.demos.length > 0)
}

export function demosByNewGroup() {
  return NEW_COMPONENT_GROUPS.map((group) => ({
    label: group.label,
    demos: group.slugs
      .map((slug) => DEMO_BY_SLUG.get(slug))
      .filter((demo): demo is DemoEntry => demo !== undefined)
      .sort((a, b) => a.title.localeCompare(b.title)),
  })).filter((group) => group.demos.length > 0)
}
