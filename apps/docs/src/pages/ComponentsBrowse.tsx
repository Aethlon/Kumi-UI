import { useMemo, useState } from "react"
import { ArrowUpRight, MagnifyingGlass } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { NEW_COMPONENT_SLUGS, type Category } from "../catalog"
import { DEMOS, NEW_DEMOS, demosByCategory } from "../demos"
import { navigate } from "../route"

/*
 * /components — the browse directory, shadcnblocks-style: one search,
 * one chip row (All, New, then each family with its count), and simple
 * cards. Every card opens the preview at /components/<slug>.
 */

type CategoryFilter = "all" | "new" | Category

interface ChipDef {
  id: CategoryFilter
  label: string
  count: number
}

const CHIPS: ChipDef[] = [
  { id: "all", label: "All", count: DEMOS.length },
  ...(NEW_DEMOS.length > 0
    ? [{ id: "new" as CategoryFilter, label: "New", count: NEW_DEMOS.length }]
    : []),
  ...demosByCategory().map((group) => ({
    id: group.category as CategoryFilter,
    label: group.category,
    count: group.demos.length,
  })),
]

function matchesCategory(slug: string, category: Category, filter: CategoryFilter) {
  if (filter === "all") return true
  if (filter === "new") return NEW_COMPONENT_SLUGS.has(slug)
  return category === filter
}

export function ComponentsBrowse() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<CategoryFilter>("all")

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return DEMOS.filter((demo) => {
      if (!matchesCategory(demo.slug, demo.category, category)) return false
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
    setCategory("all")
  }

  const filtering = query.trim().length > 0 || category !== "all"
  const activeLabel = CHIPS.find((chip) => chip.id === category)?.label ?? ""

  return (
    <article className="mx-auto w-full max-w-6xl pb-24">
      <header>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Components
          </h1>
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {DEMOS.length}
          </span>
        </div>
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground sm:text-base">
          Every component in the library. Search, filter by family, open a
          preview.
        </p>
      </header>

      <div className="mt-8 flex flex-col gap-4">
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
          className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {CHIPS.map((chip) => {
            const active = category === chip.id
            return (
              <button
                key={chip.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(chip.id)}
                className={cn(
                  "flex min-h-11 shrink-0 items-center gap-2 rounded-lg border px-3 text-sm font-normal whitespace-nowrap transition-[background-color,border-color,color] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "border-foreground bg-foreground text-background"
                    : "border-border/35 text-muted-foreground hover:border-border/60 hover:text-foreground",
                )}
              >
                {chip.id === "new" ? (
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-sky" />
                ) : null}
                {chip.label}
                <span className="font-dotmatrix text-[0.65rem] tabular-nums opacity-70">
                  {chip.count}
                </span>
              </button>
            )
          })}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="font-dotmatrix text-xs text-muted-foreground"
        >
          {filtering
            ? `${filtered.length} of ${DEMOS.length} components`
            : `${DEMOS.length} components`}
        </p>
      </div>

      {filtered.length > 0 ? (
        <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((demo) => (
            <li key={demo.slug} className="min-w-0">
              <a
                href={`/components/${demo.slug}`}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(`components/${demo.slug}`)
                }}
                className="group flex h-full flex-col rounded-2xl border border-border/35 bg-card p-5 outline-none transition-[background-color,border-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-accent/30 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                <span className="flex items-center justify-between gap-2">
                  <span className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                    {demo.category}
                  </span>
                  <span className="flex shrink-0 items-center gap-2">
                    {NEW_COMPONENT_SLUGS.has(demo.slug) ? (
                      <span className="font-dotmatrix text-[0.6rem] tracking-widest text-rx-sky uppercase">
                        New
                      </span>
                    ) : null}
                    <ArrowUpRight
                      size={16}
                      weight="light"
                      aria-hidden
                      className="text-muted-foreground transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
                    />
                  </span>
                </span>
                <span
                  title={demo.title}
                  className="mt-3 block truncate text-base font-normal text-foreground"
                >
                  {demo.title}
                </span>
                <span
                  title={demo.description}
                  className="mt-1 block truncate text-sm font-normal text-muted-foreground"
                >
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
            {category !== "all" ? ` in ${activeLabel}` : ""}.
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
