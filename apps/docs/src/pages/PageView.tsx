import { ArrowLeftIcon as ArrowLeft } from "@kumi/icons"

import { Button } from "@kumi/ui/button"

import { PAGE_BY_SLUG } from "../pagesCatalog"
import { navigate } from "../route"

/* Renders one full-page screen by slug: /pages/<slug>. */

export function PageView({ slug }: { slug: string }) {
  const entry = PAGE_BY_SLUG.get(slug)

  if (!entry) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Pages / {slug}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">Page not found</h1>
        <p className="text-sm font-normal text-muted-foreground">
          No page is registered under this slug.
        </p>
        <Button variant="secondary" className="gap-1.5" onClick={() => navigate("pages")}>
          <ArrowLeft size={16} weight="light" aria-hidden />
          All pages
        </Button>
      </div>
    )
  }

  const { Component, title, description } = entry

  return (
    <div className="flex w-full flex-col gap-6 pt-6">
      <div className="flex min-w-0 flex-col gap-1 px-5 sm:px-8">
        <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
          Pages / {entry.slug}
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="text-sm font-normal text-muted-foreground">{description}</p>
      </div>
      <Component />
    </div>
  )
}
