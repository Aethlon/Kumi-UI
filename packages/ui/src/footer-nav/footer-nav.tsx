import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import type { FooterNavLink, FooterNavProps } from "./footer-nav.types"
import {
  footerNavLinkVariants,
  footerNavVariants,
  type FooterNavLinkVariantProps,
  type FooterNavVariantProps,
} from "./footer-nav.variants"

function FooterNavLinkRow({
  link,
  onNavigate,
}: {
  link: FooterNavLink
  onNavigate?: FooterNavProps["onNavigate"]
}) {
  const variantProps: FooterNavLinkVariantProps = { active: link.active ?? false }
  return (
    <a
      data-slot="footer-nav-link"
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
        footerNavLinkVariants(variantProps),
        link.disabled && "pointer-events-none opacity-50",
      )}
    >
      {link.active ? (
        <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
      ) : null}
      {link.label}
      {link.external ? <ArrowUpRight weight="light" aria-hidden="true" /> : null}
    </a>
  )
}

function FooterNav({
  columns,
  items,
  label = "Footer",
  layout,
  size,
  onNavigate,
  className,
  children,
  ...props
}: FooterNavProps & FooterNavVariantProps) {
  const effectiveLayout = layout ?? (items && !columns ? "stacked" : "columns")

  return (
    <nav
      data-slot="footer-nav"
      aria-label={label}
      className={cn(footerNavVariants({ layout: effectiveLayout, size }), className)}
      {...props}
    >
      {children ??
        (columns ? (
          columns.map((column) => (
            <div key={column.id} className="min-w-0">
              <p className="mb-2.5 font-dotmatrix text-xs text-muted-foreground uppercase">
                {column.label}
              </p>
              <ul className="m-0 grid list-none gap-2 p-0">
                {column.links.map((link) => (
                  <li key={link.id}>
                    <FooterNavLinkRow link={link} onNavigate={onNavigate} />
                  </li>
                ))}
              </ul>
            </div>
          ))
        ) : (
          <ul
            className={cn(
              "m-0 list-none p-0",
              effectiveLayout === "inline" ? "flex flex-wrap items-center gap-x-5 gap-y-2" : "grid gap-2",
            )}
          >
            {items?.map((link) => (
              <li key={link.id}>
                <FooterNavLinkRow link={link} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        ))}
    </nav>
  )
}

export { FooterNav }
