import { Suspense, useMemo, useState } from "react"
import { motion } from "motion/react"
import { ArrowUpRightIcon as ArrowUpRight, SearchIcon as MagnifyingGlass } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { fadeUp } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

import { DEMOS, loadDemoComponent, type DemoEntry } from "../demos"
import { navigate } from "../route"

/*
 * Components tab for the landing page: every catalog demo rendered live in a
 * dotted mini stage. Rendering is capped (60 at a time, +60 per "Show all")
 * so a full catalog never mounts hundreds of live demos at once.
 */

const PAGE_SIZE = 60

const HOVER_LIFT =
  "transition-[box-shadow,translate] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]"

const VIEWPORT = { once: true, margin: "-80px" } as const

/* Same dotted stage as DemoFrame (22px grid, border token, radial fade). */
const STAGE_DOTS = {
  backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
  backgroundSize: "22px 22px",
  WebkitMaskImage:
    "radial-gradient(ellipse 78% 72% at 50% 50%, black 35%, transparent 80%)",
  maskImage:
    "radial-gradient(ellipse 78% 72% at 50% 50%, black 35%, transparent 80%)",
} as const

const CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(DEMOS.map((demo) => demo.category))),
]

function ComponentCard({ demo }: { demo: DemoEntry }) {
  const Demo = loadDemoComponent(demo.slug)

  return (
    <motion.article
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      className={cn(
        "group flex flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        HOVER_LIFT,
      )}
    >
      <div className="relative min-h-40 overflow-hidden">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-70"
          style={STAGE_DOTS}
        />
        <div className="relative flex min-h-40 items-start justify-center px-4 pt-6 pb-4">
          <div className="max-h-40 w-full origin-top scale-[0.85] overflow-hidden">
            {Demo ? (
              <Suspense
                fallback={
                  <div
                    aria-hidden
                    className="h-40 w-full animate-pulse rounded-lg bg-muted motion-reduce:animate-none"
                  />
                }
              >
                <Demo />
              </Suspense>
            ) : (
              <span className="sr-only">{demo.title} preview unavailable</span>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto flex items-start justify-between gap-3 px-5 py-4">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:text-brand">
            {demo.title}
          </h3>
          <p className="text-micro mt-1 truncate">{demo.category}</p>
        </div>
        <Button
          size="sm"
          variant="secondary"
          className="shrink-0"
          aria-label={`Open ${demo.title}`}
          onClick={() => navigate(`components/${demo.slug}`)}
        >
          Open
          <span
            aria-hidden
            className="inline-flex -translate-x-0.5 opacity-0 transition-[opacity,translate] duration-200 ease-[var(--ease-snappy)] group-hover:translate-x-0 group-hover:opacity-100"
          >
            <ArrowUpRight weight="light" />
          </span>
        </Button>
      </div>
    </motion.article>
  )
}

export function ComponentsGrid() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("All")
  const [limit, setLimit] = useState(PAGE_SIZE)

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return DEMOS.filter((demo) => {
      if (category !== "All" && demo.category !== category) return false
      if (!needle) return true
      return (
        demo.title.toLowerCase().includes(needle) ||
        demo.category.toLowerCase().includes(needle) ||
        demo.slug.toLowerCase().includes(needle)
      )
    })
  }, [query, category])

  const visible = filtered.slice(0, limit)
  const remaining = filtered.length - visible.length

  return (
    <section aria-label="All components" className="mt-10 sm:mt-12">
      <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={VIEWPORT}>
        <div className="flex items-center gap-3">
          <p className="text-micro">Catalog</p>
          <span aria-hidden className="h-px flex-1 bg-border/40" />
        </div>
        <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          Every component, live
        </h2>
        <p className="mt-2.5 max-w-2xl text-sm font-normal text-muted-foreground">
          The full catalog rendered in place — try a demo, then open it for
          source and variants.
        </p>
      </motion.div>

      <div className="mt-6 flex flex-col gap-4">
        <div className="relative max-w-md">
          <MagnifyingGlass
            aria-hidden
            weight="light"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="search"
            aria-label="Search components"
            placeholder="Search components…"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setLimit(PAGE_SIZE)
            }}
            className="pl-9"
          />
        </div>

        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1.5">
          {CATEGORIES.map((item) => {
            const selected = category === item
            return (
              <button
                key={item}
                type="button"
                aria-pressed={selected}
                onClick={() => {
                  setCategory(item)
                  setLimit(PAGE_SIZE)
                }}
                className={cn(
                  "rounded-full px-3.5 py-1.5 text-xs font-normal outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {item}
              </button>
            )
          })}
        </div>

        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {filtered.length} components
        </p>
      </div>

      {visible.length > 0 ? (
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((demo) => (
            <ComponentCard key={demo.slug} demo={demo} />
          ))}
        </div>
      ) : (
        <div className="mt-4 rounded-2xl bg-card px-5 py-10 text-center shadow-[var(--shadow-card)]">
          <p className="text-sm font-normal text-muted-foreground">
            No components match{" "}
            <span className="text-foreground">
              &ldquo;{query.trim()}&rdquo;
            </span>
            {category !== "All" ? ` in ${category}` : ""}.
          </p>
          <Button
            size="sm"
            variant="secondary"
            className="mt-4"
            onClick={() => {
              setQuery("")
              setCategory("All")
              setLimit(PAGE_SIZE)
            }}
          >
            Clear search
          </Button>
        </div>
      )}

      {remaining > 0 ? (
        <div className="mt-8 flex flex-col items-center gap-2">
          <Button
            variant="secondary"
            aria-label={`Show all — ${remaining} more components`}
            onClick={() => setLimit((value) => value + PAGE_SIZE)}
          >
            Show all
          </Button>
          <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            SHOWING {visible.length} OF {filtered.length} · {remaining} MORE
          </p>
        </div>
      ) : null}
    </section>
  )
}
