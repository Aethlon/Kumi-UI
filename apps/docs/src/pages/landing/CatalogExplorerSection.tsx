import { useMemo, useState } from "react"
import { ArrowRightIcon as ArrowRight, ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"

import { DEMOS, demosByCategory } from "../../demos"
import { navigate } from "../../route"
import {
  LANDING_CONTAINER,
  LANDING_PAD,
  LANDING_SECTION,
  Reveal,
  SectionHeader,
} from "./shared"

export function CatalogExplorerSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Agents")

  const categoryGroups = useMemo(() => demosByCategory(), [])
  const currentGroup = useMemo(
    () =>
      categoryGroups.find((g) => g.category === selectedCategory) ?? categoryGroups[0],
    [categoryGroups, selectedCategory],
  )
  const featuredItems = currentGroup ? currentGroup.demos.slice(0, 6) : []
  const componentCount = DEMOS.length.toLocaleString("en-US")

  return (
    <section aria-label="Component directory" className={LANDING_SECTION}>
      <div className={cn(LANDING_CONTAINER, LANDING_PAD)}>
        <SectionHeader
          index="02"
          eyebrow="One route per component"
          title={`${componentCount} components, each live at its own address.`}
          description={`Filter all ${categoryGroups.length} families below. Every slug opens a working example with controls, props docs and copyable code — no screenshots.`}
          action={
            <Button size="sm" onClick={() => navigate("components")} className="min-h-11 gap-1.5">
              Browse all components
              <ArrowRight size={13} weight="light" aria-hidden />
            </Button>
          }
        />

        <Reveal className="mt-10">
          <div role="group" aria-label="Filter directory preview by family" className="flex flex-wrap gap-2">
            {categoryGroups.map((group) => {
              const category = group.category
              const active = selectedCategory === category
              const count = group.demos.length
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={cn(
                    "inline-flex min-h-11 items-center gap-2 rounded-lg border px-3.5 font-dotmatrix text-xs tracking-wider uppercase transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-transparent bg-transparent text-muted-foreground hover:border-border/35 hover:bg-card hover:text-foreground",
                  )}
                >
                  <span>{category}</span>
                  <span className="tabular-nums opacity-70">{count}</span>
                </button>
              )
            })}
          </div>

          <ul className="mt-6 divide-y divide-border/30 border-y border-border/30">
            {featuredItems.map((demo) => (
              <li key={demo.slug}>
                <a
                  href={`/components/${demo.slug}`}
                  onClick={(e) => {
                    e.preventDefault()
                    navigate(`components/${demo.slug}`)
                  }}
                  className="group flex min-h-11 items-center justify-between gap-4 py-3 transition-colors duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset sm:px-2"
                >
                  <span className="flex min-w-0 items-baseline gap-3">
                    <span className="hidden shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums sm:inline">
                      {demo.slug}
                    </span>
                    <span className="truncate text-sm font-normal text-foreground" title={demo.title}>
                      {demo.title}
                    </span>
                  </span>
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="hidden max-w-md truncate text-xs font-normal text-muted-foreground md:block">
                      {demo.description}
                    </span>
                    <ArrowUpRight
                      size={14}
                      weight="light"
                      aria-hidden
                      className="shrink-0 text-muted-foreground transition-[color,transform] duration-200 ease-[var(--ease-snappy)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground"
                    />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <p
            aria-live="polite"
            className="mt-4 font-dotmatrix text-xs tracking-wider text-muted-foreground uppercase"
          >
            Showing 6 of {currentGroup?.demos.length ?? 0} in {currentGroup?.category} ·{" "}
            {componentCount} total across {categoryGroups.length} families
          </p>
        </Reveal>
      </div>
    </section>
  )
}
