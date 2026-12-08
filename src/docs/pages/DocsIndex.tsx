import { useMemo, useState } from "react"
import { MagnifyingGlass } from "@phosphor-icons/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { XIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

import { CATALOG, CATEGORY_ORDER } from "../catalog"
import { DEMO_BY_SLUG } from "../demos"
import { navigate } from "../route"
import { MDX_SLUGS, MDX_TITLES } from "./MdxDoc"

/*
 * Dedicated documentation index (route "docs"). Every MDX guide is listed
 * here instead of flooding the sidebar: grouped by catalog category, with
 * a search filter and category chips. "Read" opens the component page —
 * which already embeds the guide via ComponentDocs — while "Guide" opens
 * the standalone MDX page.
 */

const FALLBACK_CATEGORY = "Guides"

interface DocEntry {
  slug: string
  title: string
  category: string
  description?: string
  hasDemo: boolean
}

const DOCS: DocEntry[] = MDX_SLUGS.map((slug) => {
  const meta = CATALOG[slug]
  return {
    slug,
    title: MDX_TITLES[slug] ?? slug,
    category: meta?.category ?? FALLBACK_CATEGORY,
    description: meta?.description,
    hasDemo: DEMO_BY_SLUG.has(slug),
  }
})

const CATEGORY_SEQUENCE: string[] = [...CATEGORY_ORDER, FALLBACK_CATEGORY]

const PRESENT_CATEGORIES: string[] = CATEGORY_SEQUENCE.filter((category) =>
  DOCS.some((doc) => doc.category === category),
)

/** Hover lift shared with the overview cards: translate + elevation shadow, eased tween only. */
const HOVER_LIFT =
  "transition-[translate,box-shadow] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]"

function DocCard({ doc }: { doc: DocEntry }) {
  return (
    <article
      className={cn(
        "group flex h-full flex-col rounded-2xl bg-card p-5 shadow-[var(--shadow-card)]",
        HOVER_LIFT,
      )}
    >
      <p className="text-micro">{doc.category}</p>
      <h3 className="mt-2.5 text-base font-normal text-foreground">{doc.title}</h3>
      <p className="mt-1 truncate font-dotmatrix text-xs text-muted-foreground">
        {doc.slug}
      </p>
      {doc.description ? (
        <p className="mt-3 line-clamp-2 text-sm font-normal text-muted-foreground">
          {doc.description}
        </p>
      ) : null}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
        {doc.hasDemo ? (
          <Button
            size="sm"
            onClick={() => navigate(`components/${doc.slug}`)}
            aria-label={`Read the ${doc.title} component page`}
          >
            Read
          </Button>
        ) : null}
        <Button
          size="sm"
          variant="ghost"
          onClick={() => navigate(`docs/${doc.slug}`)}
          aria-label={`Open the standalone ${doc.title} guide`}
        >
          Guide
        </Button>
      </div>
    </article>
  )
}

export function DocsIndex() {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string>("All")

  const normalizedQuery = query.trim().toLowerCase()
  const searching = normalizedQuery.length > 0

  const matches = (doc: DocEntry) =>
    !searching ||
    doc.title.toLowerCase().includes(normalizedQuery) ||
    doc.slug.toLowerCase().includes(normalizedQuery) ||
    doc.category.toLowerCase().includes(normalizedQuery) ||
    (doc.description?.toLowerCase().includes(normalizedQuery) ?? false)

  const filtered = DOCS.filter(
    (doc) =>
      matches(doc) && (category === "All" || doc.category === category),
  )

  const grouped = useMemo(
    () =>
      CATEGORY_SEQUENCE.map((name) => ({
        category: name,
        docs: filtered.filter((doc) => doc.category === name),
      })).filter((group) => group.docs.length > 0),
    [filtered],
  )

  const categoryCount = (name: string) =>
    DOCS.filter((doc) => doc.category === name).length

  function clearFilters() {
    setQuery("")
    setCategory("All")
  }

  return (
    <div className="pb-16">
      <p className="text-micro">Documentation</p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        Docs
      </h1>
      <p className="mt-4 max-w-2xl text-base font-normal text-muted-foreground">
        Installation, usage and API for every component.
      </p>
      <p className="mt-3 font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        {`${DOCS.length} guides · ${PRESENT_CATEGORIES.length} categories`}
      </p>

      <div className="mt-8 flex flex-col gap-4">
        <div className="relative max-w-md">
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
            placeholder="Search guides…"
            aria-label="Search documentation"
            className="pr-8 pl-8"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <XIcon className="size-3.5" aria-hidden />
            </button>
          ) : null}
        </div>

        <div
          role="group"
          aria-label="Filter guides by category"
          className="flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            aria-pressed={category === "All"}
            onClick={() => setCategory("All")}
            className={cn(
              "rounded-full px-3.5 py-1.5 font-dotmatrix text-[0.65rem] tracking-wide uppercase outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
              category === "All"
                ? "bg-foreground text-background shadow-[var(--shadow-surface)]"
                : "bg-card text-muted-foreground shadow-[var(--shadow-surface)] hover:text-foreground",
            )}
          >
            {`All ${DOCS.length}`}
          </button>
          {PRESENT_CATEGORIES.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
              className={cn(
                "rounded-full px-3.5 py-1.5 font-dotmatrix text-[0.65rem] tracking-wide uppercase outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                category === name
                  ? "bg-foreground text-background shadow-[var(--shadow-surface)]"
                  : "bg-card text-muted-foreground shadow-[var(--shadow-surface)] hover:text-foreground",
              )}
            >
              {`${name} ${categoryCount(name)}`}
            </button>
          ))}
        </div>

        <p
          role="status"
          aria-live="polite"
          className="font-dotmatrix text-[0.65rem] text-muted-foreground"
        >
          {`${filtered.length} of ${DOCS.length} guides`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
          <p className="text-sm font-normal text-muted-foreground">
            {`No guides match “${query.trim()}”`}
            {category !== "All" ? ` in ${category}` : ""}. Try a component name
            or clear the filters.
          </p>
          <Button
            variant="secondary"
            size="sm"
            className="mt-4"
            onClick={clearFilters}
          >
            Clear search
          </Button>
        </div>
      ) : (
        grouped.map((group) => (
          <section key={group.category} className="mt-10" aria-label={group.category}>
            <div className="flex items-baseline justify-between gap-3">
              <h2 className="text-micro">{group.category}</h2>
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                {group.docs.length}
              </span>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {group.docs.map((doc) => (
                <DocCard key={doc.slug} doc={doc} />
              ))}
            </div>
          </section>
        ))
      )}

      <section className="mt-16 rounded-2xl bg-card p-6 shadow-[var(--shadow-card)] sm:p-8">
        <p className="text-micro">Start here</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-foreground">
          New to Kumi?
        </h2>
        <p className="mt-3 max-w-xl text-sm font-normal text-muted-foreground">
          Install the token layer and copy components in with the shadcn
          registry, or take the compiled npm bundle. Theming is one provider —
          dark by default, one accent hue for everything live.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-2.5">
          <Button onClick={() => navigate("installation")}>Installation</Button>
          <Button variant="secondary" onClick={() => navigate("theming")}>
            Theming
          </Button>
        </div>
      </section>
    </div>
  )
}
