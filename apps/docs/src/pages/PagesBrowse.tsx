import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { PAGES_CATALOG, PAGE_FAMILIES } from "../pagesCatalog"
import { navigate } from "../route"

/* Index of full-page screens: families, each with its variants. Same
   card language as the Components directory. */

export function PagesBrowse() {
  return (
    <div className="flex w-full flex-col gap-12">
      <header>
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Pages
          </h1>
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {PAGES_CATALOG.length}
          </span>
        </div>
        <p className="mt-2 max-w-[62ch] text-sm leading-relaxed font-normal text-muted-foreground sm:text-base">
          Complete screens built from the library's own components. Each one
          is a working page, not a mockup.
        </p>
      </header>

      {PAGE_FAMILIES.map((family) => {
        const pages = PAGES_CATALOG.filter((page) => page.family === family)
        return (
          <section key={family} className="flex flex-col gap-4">
            <div className="flex items-baseline gap-x-3">
              <h2 className="text-base font-semibold tracking-tight text-foreground">
                {family}
              </h2>
              <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {pages.length}
              </span>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <a
                  key={page.slug}
                  href={`/pages/${page.slug}`}
                  onClick={(event) => {
                    event.preventDefault()
                    navigate(`pages/${page.slug}`)
                  }}
                  className="group flex h-full flex-col rounded-2xl border border-border/35 bg-card p-5 outline-none transition-[background-color,border-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-accent/30 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex items-center justify-between gap-2">
                    <span
                      title={page.title}
                      className="min-w-0 truncate text-base font-normal text-foreground"
                    >
                      {page.title}
                    </span>
                    <ArrowUpRight
                      size={16}
                      weight="light"
                      aria-hidden
                      className="shrink-0 text-muted-foreground transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-focus-visible:-translate-y-0.5 group-focus-visible:translate-x-0.5"
                    />
                  </span>
                  <span
                    title={page.description}
                    className="mt-1.5 line-clamp-2 text-sm font-normal text-muted-foreground"
                  >
                    {page.description}
                  </span>
                </a>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
