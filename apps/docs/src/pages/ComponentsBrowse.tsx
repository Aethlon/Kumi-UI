import { useMemo, useState } from "react"
import { MagnifyingGlass } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { NEW_COMPONENT_SLUGS } from "../catalog"
import { DEMOS, NEW_DEMOS, demosByCategory } from "../demos"
import { navigate } from "../route"

/*
 * /components — the browse index. One search, flat category tabs, and a
 * hairline-top grid of borderless cells. Every row opens the component
 * preview at /components/<slug>.
 */

const NEW_TAB = `New (${NEW_DEMOS.length})`

const CATEGORIES: string[] = [
  "All",
  ...(NEW_DEMOS.length > 0 ? [NEW_TAB] : []),
  ...demosByCategory().map((group) => group.category),
]

export function ComponentsBrowse() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return DEMOS.filter((demo) => {
      if (category === NEW_TAB) {
        if (!NEW_COMPONENT_SLUGS.has(demo.slug)) return false
      } else if (category !== "All" && demo.category !== category) {
        return false
      }
      if (!needle) return true
      return (
        demo.title.toLowerCase().includes(needle) ||
        demo.slug.toLowerCase().includes(needle) ||
        demo.description.toLowerCase().includes(needle)
      )
    })
  }, [query, category])

  function clearFilters() {
    setQuery("")
    setCategory("All")
  }

  return (
    <article className="mx-auto w-full max-w-6xl pb-24">
      <header>
        <p className="text-micro">Catalog</p>
        <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
          Components
        </h1>
        <p className="mt-4 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
          Every component in the library. Search by name or description,
          filter by category, open a preview.
        </p>
        <div aria-hidden className="mt-10 h-px w-full bg-border/40" />
      </header>

      <div className="mt-8 flex flex-col gap-5">
        <div className="relative w-full sm:max-w-sm">
          <MagnifyingGlass
            aria-hidden
            weight="light"
            className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("")
            }}
            placeholder="Search components…"
            aria-label="Search components"
            className={cn("h-11 pr-8 pl-8", query && "pr-11")}
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1 flex size-9 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <XIcon className="size-3.5" aria-hidden />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter by category"
          className="flex gap-5 overflow-x-auto border-b border-border/40 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORIES.map((name) => {
            const active = category === name
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(name)}
                className={cn(
                  "-mb-px flex min-h-11 shrink-0 items-end border-b-2 pb-2.5 text-sm font-normal whitespace-nowrap outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "border-foreground text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {name}
              </button>
            )
          })}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="font-dotmatrix text-xs text-muted-foreground"
        >
          {filtered.length === DEMOS.length
            ? `${DEMOS.length} components`
            : `${filtered.length} of ${DEMOS.length} components`}
        </p>
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 sm:gap-x-8">
          {filtered.map((demo) => (
            <li key={demo.slug} className="min-w-0 border-t border-border/40">
              <a
                href={`/components/${demo.slug}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`components/${demo.slug}`)
                }}
                className="group block min-h-11 rounded-sm py-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="text-micro block truncate">
                    {demo.category}
                  </span>
                  {NEW_COMPONENT_SLUGS.has(demo.slug) ? (
                    <span className="shrink-0 font-dotmatrix text-[0.6rem] tracking-widest text-rx-sky uppercase">
                      New
                    </span>
                  ) : null}
                </span>
                <span className="mt-1.5 flex items-baseline justify-between gap-3">
                  <span className="min-w-0 truncate text-base font-normal text-foreground group-hover:underline group-hover:decoration-border group-hover:underline-offset-4">
                    {demo.title}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                    {demo.slug}
                  </span>
                </span>
                <span className="mt-1 block truncate text-sm font-normal text-muted-foreground">
                  {demo.description}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-10 max-w-[62ch]">
          <p className="text-sm font-normal text-foreground">
            {`Nothing matches “${query.trim()}”`}
            {category !== "All" ? ` in ${category}` : ""}.
          </p>
          <p className="mt-1.5 text-sm leading-relaxed font-normal text-muted-foreground">
            Try a component name, or clear the filters and browse the full
            catalog.
          </p>
          <Button
            variant="ghost"
            size="sm"
            className="mt-3 -ml-3"
            onClick={clearFilters}
          >
            Clear search
          </Button>
        </div>
      )}
    </article>
  )
}
