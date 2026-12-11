import * as React from "react"
import { PlainListIcon as List, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import type { SiteHeaderProps } from "./site-header.types"
import { siteHeaderVariants, type SiteHeaderVariantProps } from "./site-header.variants"

function SiteHeader({
  brand,
  brandLabel,
  brandMeta,
  brandMark,
  brandHref,
  nav,
  actions,
  meta,
  mobileNav,
  menuOpen,
  defaultMenuOpen = false,
  onMenuOpenChange,
  variant,
  sticky,
  size,
  className,
  children,
  ...props
}: SiteHeaderProps & SiteHeaderVariantProps) {
  const [internalOpen, setInternalOpen] = React.useState(defaultMenuOpen)
  const isOpen = menuOpen ?? internalOpen
  const panelId = React.useId().replace(/:/g, "")
  const hasMobileNav = mobileNav !== undefined && mobileNav !== null

  function toggleMenu() {
    const next = !isOpen
    if (menuOpen === undefined) setInternalOpen(next)
    onMenuOpenChange?.(next)
  }

  const compositeBrand =
    brand ??
    (brandLabel || brandMark ? (
      <a
        href={brandHref}
        data-slot="site-header-brand-link"
        className="inline-flex min-w-0 items-center gap-2.5 rounded-lg outline-none transition-colors duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
      >
        {brandMark ? (
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted text-foreground [&_svg]:size-4"
          >
            {brandMark}
          </span>
        ) : null}
        <span className="min-w-0">
          <span className="block truncate text-sm font-normal text-foreground">{brandLabel}</span>
          {brandMeta ? (
            <span className="block truncate font-dotmatrix text-xs font-normal text-muted-foreground">
              {brandMeta}
            </span>
          ) : null}
        </span>
      </a>
    ) : null)

  return (
    <header
      data-slot="site-header"
      data-sticky={sticky || undefined}
      className={cn(siteHeaderVariants({ variant, sticky, size }), className)}
      {...props}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) toggleMenu()
        props.onKeyDown?.(event)
      }}
    >
      <div
        data-slot="site-header-bar"
        className="flex h-14 w-full min-w-0 items-center gap-3 px-4 sm:gap-4 sm:px-6"
      >
        {compositeBrand ? (
          <div data-slot="site-header-brand" className="flex min-w-0 shrink-0 items-center">
            {compositeBrand}
          </div>
        ) : null}
        {nav || children ? (
          <div
            data-slot="site-header-nav"
            className="hidden min-w-0 flex-1 items-center gap-1 md:flex"
          >
            {nav ?? children}
          </div>
        ) : (
          <div className="min-w-0 flex-1" aria-hidden="true" />
        )}
        {meta ? (
          <div
            data-slot="site-header-meta"
            className="hidden shrink-0 font-dotmatrix text-xs font-normal text-muted-foreground lg:block"
          >
            {meta}
          </div>
        ) : null}
        {actions ? (
          <div data-slot="site-header-actions" className="ml-auto flex shrink-0 items-center gap-2">
            {actions}
          </div>
        ) : null}
        {hasMobileNav ? (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="shrink-0 md:hidden"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            aria-controls={panelId}
            onClick={toggleMenu}
          >
            <span aria-hidden="true" className="relative inline-flex size-4 items-center justify-center">
              <List
                weight="light"
                className={cn(
                  "absolute transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  isOpen ? "scale-50 opacity-0" : "scale-100 opacity-100",
                )}
              />
              <X
                weight="light"
                className={cn(
                  "absolute transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                  isOpen ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              />
            </span>
          </Button>
        ) : null}
      </div>
      {hasMobileNav ? (
        <div
          id={panelId}
          data-slot="site-header-mobile-nav"
          data-open={isOpen || undefined}
          data-closed={!isOpen || undefined}
          aria-hidden={!isOpen}
          inert={!isOpen}
          className={cn(
            "grid border-t border-border/35 transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none md:hidden",
            isOpen ? "opacity-100" : "border-t-transparent opacity-0",
          )}
          style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="px-4 py-3">{mobileNav}</div>
          </div>
        </div>
      ) : null}
    </header>
  )
}

export { SiteHeader }
