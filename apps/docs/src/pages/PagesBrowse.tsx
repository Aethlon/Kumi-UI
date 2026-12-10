import { ArrowUpRight } from "@phosphor-icons/react"

import { Badge } from "@kumi/ui/badge"

import { PAGES_CATALOG, PAGE_FAMILIES } from "../pagesCatalog"
import { navigate } from "../route"

/* Index of full-page screens: families, each with its variants. */

export function PagesBrowse() {
  return (
    <div className="flex w-full flex-col gap-10">
      <header className="flex flex-col gap-2">
        <div className="flex items-center gap-2.5">
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">Pages</h1>
          <Badge variant="secondary">{PAGES_CATALOG.length}</Badge>
        </div>
        <p className="max-w-2xl text-sm font-normal text-muted-foreground">
          Complete screens built from the library's own components, grouped by family.
          Each one is a working page, not a mockup.
        </p>
      </header>

      {PAGE_FAMILIES.map((family) => {
        const pages = PAGES_CATALOG.filter((page) => page.family === family)
        return (
          <section key={family} className="flex flex-col gap-4">
            <div className="flex items-center gap-2.5">
              <h2 className="text-base font-semibold tracking-tight text-foreground">{family}</h2>
              <Badge variant="secondary">{pages.length}</Badge>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {pages.map((page) => (
                <button
                  key={page.slug}
                  type="button"
                  onClick={() => navigate(`pages/${page.slug}`)}
                  className="group flex min-h-28 flex-col items-start gap-2 rounded-2xl border border-border/35 bg-card p-5 text-left outline-none transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] hover:border-border/60 hover:bg-accent/30 active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span className="flex w-full items-center justify-between gap-2">
                    <span className="text-base font-normal text-foreground">{page.title}</span>
                    <ArrowUpRight
                      size={16}
                      weight="light"
                      aria-hidden
                      className="shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="text-sm font-normal text-muted-foreground">{page.description}</span>
                  <span className="mt-auto pt-2 font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
                    /pages/{page.slug}
                  </span>
                </button>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
