import type { ComponentType } from "react"

import { CATALOG, CATEGORY_ORDER, type CatalogEntry } from "./catalog"

/*
 * Demos are auto-discovered: dropping a file into ./demos registers it in the
 * viewer, and its raw source powers the Code tab. No manual wiring.
 */

interface DemoModule {
  default: ComponentType
}

const modules = import.meta.glob<DemoModule>("./demos/*.tsx", { eager: true })
const sources = import.meta.glob<string>("./demos/*.tsx", {
  eager: true,
  query: "?raw",
  import: "default",
})

export interface DemoEntry extends CatalogEntry {
  slug: string
  Component: ComponentType
  code: string
}

export const DEMOS: DemoEntry[] = Object.entries(modules)
  .flatMap(([path, mod]) => {
    const slug = path.replace("./demos/", "").replace(/\.tsx$/, "")
    const meta = CATALOG[slug]
    if (!meta) return []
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

export function demosByCategory() {
  return CATEGORY_ORDER.map((category) => ({
    category,
    demos: DEMOS.filter((demo) => demo.category === category),
  })).filter((group) => group.demos.length > 0)
}
