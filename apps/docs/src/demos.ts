import { lazy, type ComponentType } from "react"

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
 *
 * Metadata (slug/title/category/code) stays eager via the raw glob so the
 * sidebar, palette and browse pages render without loading any demo.
 * The demo components themselves are lazy: each example becomes its own
 * chunk, fetched on demand by DemoFrame / ComponentsGrid through
 * `loadDemoComponent`, keeping the main bundle free of ~300 examples.
 */

interface DemoModule {
  default: ComponentType
}

/* Literal patterns: Vite statically analyses import.meta.glob, so the glob
   cannot live in a constant. */
const loaders = import.meta.glob<DemoModule>(
  "../../../packages/ui/src/*/examples/*.tsx",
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
  code: string
}

/* First loader per slug wins; the lazy component cache below keeps the
   React.lazy identity stable across renders and mounts. */
const loaderBySlug = new Map<string, () => Promise<DemoModule>>()
for (const [path, load] of Object.entries(loaders)) {
  const slug = demoSlug(path)
  if (!loaderBySlug.has(slug)) loaderBySlug.set(slug, load)
}

const componentCache = new Map<string, ComponentType>()

/**
 * Returns the (cached) lazy component for a demo slug, or null when no
 * example file exists for it. Rendering it requires a <Suspense> boundary.
 */
export function loadDemoComponent(slug: string): ComponentType | null {
  const loader = loaderBySlug.get(slug)
  if (!loader) return null
  let cached = componentCache.get(slug)
  if (!cached) {
    cached = lazy(loader)
    componentCache.set(slug, cached)
  }
  return cached
}

export const DEMOS: DemoEntry[] = Object.entries(sources)
  .flatMap(([path, code]) => {
    const slug = demoSlug(path)
    const meta = CATALOG[slug]
    if (!meta || !loaderBySlug.has(slug)) return []
    return [
      {
        slug,
        ...meta,
        code: code ?? "",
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
