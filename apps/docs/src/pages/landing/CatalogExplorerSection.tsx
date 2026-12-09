import { useMemo, useState } from "react"
import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"

import { DEMOS, demosByCategory } from "../../demos"
import { navigate } from "../../route"
import { LANDING_FEATURED_CATEGORIES } from "./landingData"

const MARQUEE_SLUGS = [...DEMOS]
  .sort((a, b) => a.title.localeCompare(b.title))
  .slice(0, 28)

export function CatalogExplorerSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Agents")

  const categoryGroups = useMemo(() => demosByCategory(), [])
  const currentGroup = useMemo(
    () =>
      categoryGroups.find((g) => g.category === selectedCategory) ??
      categoryGroups[0],
    [categoryGroups, selectedCategory],
  )
  const featuredItems = currentGroup ? currentGroup.demos.slice(0, 6) : []
  const doubledMarquee = [...MARQUEE_SLUGS, ...MARQUEE_SLUGS]

  return (
    <section
      aria-label="Component directory"
      className="border-b border-border/30 bg-background py-20 lg:py-28"
    >
      {/* Smooth component slug ticker */}
      <div
        aria-hidden
        className="mb-16 overflow-hidden border-y border-border/30 py-3 [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
      >
        <div className="s02-marquee flex w-max items-center gap-6 pr-6">
          {doubledMarquee.map((demo, idx) => (
            <span key={`${demo.slug}-${idx}`} className="flex shrink-0 items-center gap-6">
              <span className="font-dotmatrix text-xs tracking-[0.14em] text-muted-foreground uppercase">
                {demo.slug}
              </span>
              <span className="size-1 rounded-full bg-border" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-3 font-dotmatrix text-xs text-muted-foreground uppercase">
              <span className="text-foreground">03</span>
              <span aria-hidden className="h-px w-5 bg-border/60" />
              <span>Dynamic component routing</span>
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {DEMOS.length} components routed cleanly at /components.
            </h2>
            <p className="mt-3 max-w-[58ch] text-base leading-relaxed font-normal text-muted-foreground">
              Browse across all {categoryGroups.length} domains. Every component
              lives at its own dynamic route with live controls, props docs,
              and copyable code.
            </p>
          </div>

          <Button
            size="sm"
            onClick={() => navigate("components")}
            className="gap-1.5"
          >
            Browse full /components catalog
            <ArrowRight size={13} weight="light" aria-hidden />
          </Button>
        </div>

        {/* Category filter row */}
        <div
          role="tablist"
          aria-label="Filter directory preview"
          className="mt-8 flex flex-wrap gap-1.5"
        >
          {LANDING_FEATURED_CATEGORIES.map((category) => {
            const active = selectedCategory === category
            const count =
              categoryGroups.find((g) => g.category === category)?.demos.length ?? 0
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "inline-flex min-h-9 items-center gap-2 rounded-lg px-3 font-dotmatrix text-xs uppercase transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  active
                    ? "bg-foreground text-background"
                    : "border border-border/30 bg-card text-muted-foreground hover:border-border/60 hover:text-foreground",
                )}
              >
                <span>{category}</span>
                <span className="opacity-65 tabular-nums">{count}</span>
              </button>
            )
          })}
        </div>

        {/* Interactive grid of dynamic /components/:slug links */}
        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {featuredItems.map((demo) => (
            <a
              key={demo.slug}
              href={`/components/${demo.slug}`}
              onClick={(e) => {
                e.preventDefault()
                navigate(`components/${demo.slug}`)
              }}
              className="group flex flex-col justify-between gap-4 rounded-2xl border border-border/35 bg-card p-5 transition-colors duration-200 ease-[var(--ease-snappy)] hover:border-border/65 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-dotmatrix text-[0.62rem] tracking-widest text-muted-foreground uppercase">
                  /components/{demo.slug}
                </span>
                <ArrowUpRight
                  size={14}
                  weight="light"
                  aria-hidden
                  className="shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                />
              </div>

              <div>
                <h3 className="text-base font-normal text-foreground">{demo.title}</h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                  {demo.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
