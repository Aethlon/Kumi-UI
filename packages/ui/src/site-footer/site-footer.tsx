import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Separator } from "../separator/separator"
import type { SiteFooterLink, SiteFooterProps } from "./site-footer.types"
import {
  siteFooterLinkVariants,
  siteFooterVariants,
  type SiteFooterVariantProps,
} from "./site-footer.variants"

function SiteFooterLinkRow({
  link,
  onNavigate,
}: {
  link: SiteFooterLink
  onNavigate?: SiteFooterProps["onNavigate"]
}) {
  return (
    <a
      data-slot="site-footer-link"
      data-active={link.active || undefined}
      href={link.disabled ? undefined : link.href}
      aria-current={link.active ? "page" : undefined}
      aria-disabled={link.disabled || undefined}
      tabIndex={link.disabled ? -1 : undefined}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noopener noreferrer" : undefined}
      onClick={(event) => {
        if (link.disabled) {
          event.preventDefault()
          return
        }
        onNavigate?.(link, event)
      }}
      className={cn(
        siteFooterLinkVariants({ active: link.active ?? false }),
        link.disabled && "pointer-events-none opacity-50",
      )}
    >
      {link.label}
      {link.external ? <ArrowUpRight weight="light" aria-hidden="true" /> : null}
    </a>
  )
}

function SiteFooter({
  brand,
  brandLabel,
  brandMeta,
  brandMark,
  brandHref,
  description,
  meta,
  columns,
  legalItems,
  copyright,
  actions,
  onNavigate,
  variant,
  size,
  className,
  children,
  ...props
}: SiteFooterProps & SiteFooterVariantProps) {
  const compositeBrand =
    brand ??
    (brandLabel || brandMark ? (
      <a
        href={brandHref}
        data-slot="site-footer-brand-link"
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

  const hasLegalRow = copyright || legalItems?.length || actions

  return (
    <footer
      data-slot="site-footer"
      className={cn(siteFooterVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-col gap-10 lg:flex-row lg:justify-between">
        {compositeBrand || description || meta ? (
          <div data-slot="site-footer-brand" className="min-w-0 shrink-0 lg:max-w-xs">
            {compositeBrand}
            {description ? (
              <p className="mt-3 max-w-xs text-sm font-normal text-muted-foreground">
                {description}
              </p>
            ) : null}
            {meta ? (
              <p className="mt-3 font-dotmatrix text-xs font-normal text-muted-foreground">
                {meta}
              </p>
            ) : null}
          </div>
        ) : null}
        <div data-slot="site-footer-columns" className="min-w-0 flex-1">
          {children ??
            (columns ? (
              <div className="grid grid-cols-1 gap-8 min-[480px]:grid-cols-2 lg:grid-cols-3">
                {columns.map((column) => (
                  <div key={column.id} className="min-w-0">
                    <p className="mb-2.5 font-dotmatrix text-xs font-normal text-muted-foreground uppercase">
                      {column.label}
                    </p>
                    <ul className="m-0 grid list-none gap-2 p-0">
                      {column.links.map((link) => (
                        <li key={link.id}>
                          <SiteFooterLinkRow link={link} onNavigate={onNavigate} />
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : null)}
        </div>
      </div>
      {hasLegalRow ? (
        <div data-slot="site-footer-legal" className="mt-10">
          <Separator className="mb-4 bg-border/35" />
          <div className="flex flex-col gap-3 text-xs font-normal text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {copyright ? <p className="m-0">{copyright}</p> : null}
              {legalItems?.length ? (
                <ul className="m-0 flex list-none flex-wrap items-center gap-x-4 gap-y-2 p-0">
                  {legalItems.map((link) => (
                    <li key={link.id}>
                      <SiteFooterLinkRow link={link} onNavigate={onNavigate} />
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
            {actions ? (
              <div data-slot="site-footer-actions" className="flex shrink-0 items-center gap-2">
                {actions}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </footer>
  )
}

export { SiteFooter }
