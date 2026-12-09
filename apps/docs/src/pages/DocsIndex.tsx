import { useMemo, useState } from "react"
import { ArrowRight, MagnifyingGlass } from "@phosphor-icons/react"

import { Button } from "@kumi/ui/button"
import { Input } from "@kumi/ui/input"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { CATALOG, CATEGORY_ORDER } from "../catalog"
import { DEMO_BY_SLUG } from "../demos"
import { navigate } from "../route"
import { MDX_SLUGS, MDX_TITLES } from "./MdxDoc"

/*
 * Documentation index — an index, not a link list. Every guide is a row with
 * its category, one-line description and slug; categories are the grouping.
 * The same editorial skeleton as the rest of the docs: title block, hairline,
 * numbered-free sections separated by whitespace, no section cards.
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

const START_HERE = [
  {
    title: "Installation",
    href: "/installation",
    description: "Both install paths, the files they write, and how to verify the result.",
  },
  {
    title: "Theming",
    href: "/theming",
    description: "The provider, dark and light, and the semantic token contract behind both.",
  },
  {
    title: "Design tokens",
    href: "/tokens",
    description: "Every token grouped by layer, with live values and swatches.",
  },
] as const

const FOCUS_RING = "outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
const LINK_MOTION =
  "transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]"

function DocHeader({
  eyebrow,
  title,
  description,
  meta,
}: {
  eyebrow: string
  title: string
  description: string
  meta: string
}) {
  return (
    <header>
      <p className="text-micro">{eyebrow}</p>
      <h1 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-tighter text-foreground sm:text-5xl">
        {title}
      </h1>
      <p className="mt-5 max-w-[62ch] text-base leading-relaxed font-normal text-muted-foreground sm:text-lg">
        {description}
      </p>
      <p className="mt-6 font-dotmatrix text-xs tracking-wide text-muted-foreground">{meta}</p>
      <div aria-hidden className="mt-10 h-px w-full bg-border/40" />
    </header>
  )
}

function GuideRow({ doc }: { doc: DocEntry }) {
  const primary = doc.hasDemo ? `/components/${doc.slug}` : `/docs/${doc.slug}`

  return (
    <li className="border-t border-border/40">
      <div className="flex flex-col gap-2 py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
        <div className="min-w-0">
          <a
            href={primary}
            onClick={(event) => {
              event.preventDefault()
              navigate(primary)
            }}
            className={cn(
              "inline-block rounded-sm text-base font-normal text-foreground hover:underline hover:decoration-border/60 hover:underline-offset-4",
              FOCUS_RING,
              LINK_MOTION,
            )}
          >
            {doc.title}
          </a>
          {doc.description ? (
            <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground">
              {doc.description}
            </p>
          ) : null}
        </div>
        <div className="flex shrink-0 items-baseline gap-5 font-dotmatrix text-xs">
          <span className="text-muted-foreground">{doc.slug}</span>
          {doc.hasDemo ? (
            <a
              href={`/docs/${doc.slug}`}
              onClick={(event) => {
                event.preventDefault()
                navigate(`/docs/${doc.slug}`)
              }}
              className={cn(
                "rounded-sm text-muted-foreground hover:text-foreground hover:underline hover:underline-offset-4",
                FOCUS_RING,
                LINK_MOTION,
              )}
            >
              guide
            </a>
          ) : null}
        </div>
      </div>
    </li>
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
    (doc) => matches(doc) && (category === "All" || doc.category === category),
  )

  const grouped = useMemo(
    () =>
      CATEGORY_SEQUENCE.map((name) => ({
        category: name,
        docs: filtered.filter((doc) => doc.category === name),
      })).filter((group) => group.docs.length > 0),
    [filtered],
  )

  const categoryCount = (name: string) => DOCS.filter((doc) => doc.category === name).length

  function clearFilters() {
    setQuery("")
    setCategory("All")
  }

  return (
    <article className="pb-24">
      <DocHeader
        eyebrow="Documentation"
        title="Docs"
        description="A guide for every component: what it is for, how to use it, and the demo it ships with."
        meta={`${DOCS.length} guides · ${PRESENT_CATEGORIES.length} categories · MIT`}
      />

      <div className="mt-12 flex flex-col gap-5 border-b border-border/40 pb-5 sm:flex-row sm:items-center sm:justify-between sm:gap-8">
        <div className="relative w-full max-w-sm">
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
            placeholder="Filter guides"
            aria-label="Filter guides"
            className="pr-8 pl-8"
          />
          {query ? (
            <button
              type="button"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className={cn(
                "absolute top-1/2 right-1.5 flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground hover:text-foreground",
                FOCUS_RING,
                LINK_MOTION,
              )}
            >
              <XIcon className="size-3.5" aria-hidden />
            </button>
          ) : null}
        </div>

        <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-1">
          {["All", ...PRESENT_CATEGORIES].map((name) => {
            const active = category === name
            const count = name === "All" ? DOCS.length : categoryCount(name)
            return (
              <button
                key={name}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(name)}
                className={cn(
                  "rounded-md px-2 py-1 font-dotmatrix text-[0.65rem] tracking-widest uppercase",
                  active
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                  FOCUS_RING,
                  LINK_MOTION,
                )}
              >
                {`${name} ${count}`}
              </button>
            )
          })}
        </div>
      </div>

      <p role="status" aria-live="polite" className="mt-4 font-dotmatrix text-xs text-muted-foreground">
        {`${filtered.length} of ${DOCS.length} guides`}
      </p>

      {filtered.length === 0 ? (
        <div className="mt-10 max-w-[62ch]">
          <p className="text-sm font-normal text-foreground">
            {`Nothing matches “${query.trim()}”`}
            {category !== "All" ? ` in ${category}` : ""}.
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
            Try a component name, or clear the filters and browse by category.
          </p>
          <Button variant="ghost" size="sm" className="mt-3 -ml-3" onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      ) : (
        <div className="mt-12 flex flex-col gap-14">
          {grouped.map((group) => (
            <section key={group.category} aria-label={group.category}>
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-lg font-semibold tracking-tight text-foreground">
                  {group.category}
                </h2>
                <span className="font-dotmatrix text-xs text-muted-foreground">
                  {String(group.docs.length).padStart(2, "0")}
                </span>
              </div>
              <ul className="mt-2 border-b border-border/40">
                {group.docs.map((doc) => (
                  <GuideRow key={doc.slug} doc={doc} />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <section className="mt-24 border-t border-border/40 pt-8">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Start here</h2>
        <ul className="mt-2 border-b border-border/40">
          {START_HERE.map((item) => (
            <li key={item.href} className="border-t border-border/40">
              <a
                href={item.href}
                onClick={(event) => {
                  event.preventDefault()
                  navigate(item.href)
                }}
                className={cn(
                  "group flex items-baseline justify-between gap-6 py-4 rounded-sm",
                  FOCUS_RING,
                )}
              >
                <span className="min-w-0">
                  <span className="block text-sm font-normal text-foreground">{item.title}</span>
                  <span className="mt-1 block max-w-[62ch] text-sm leading-relaxed text-muted-foreground">
                    {item.description}
                  </span>
                </span>
                <ArrowRight
                  weight="light"
                  aria-hidden
                  className="size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] group-hover:translate-x-1"
                />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  )
}
