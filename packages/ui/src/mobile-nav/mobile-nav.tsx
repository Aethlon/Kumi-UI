import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import type { MobileNavProps } from "./mobile-nav.types"
import {
  mobileNavLinkVariants,
  mobileNavVariants,
  type MobileNavLinkVariantProps,
  type MobileNavVariantProps,
} from "./mobile-nav.variants"

function MobileNav({
  items,
  label = "Primary",
  activeId,
  defaultActiveId,
  onActiveChange,
  onNavigate,
  variant,
  fixed,
  collapse,
  size,
  className,
  children,
  ...props
}: MobileNavProps &
  MobileNavVariantProps &
  Omit<MobileNavLinkVariantProps, "active">) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId ?? items?.find((item) => item.active)?.id ?? items?.[0]?.id,
  )
  const current = activeId ?? internalActive

  function handleClick(
    item: NonNullable<MobileNavProps["items"]>[number],
    event: React.MouseEvent<HTMLAnchorElement>,
  ) {
    if (activeId === undefined) setInternalActive(item.id)
    onActiveChange?.(item.id)
    onNavigate?.(item, event)
  }

  return (
    <nav
      data-slot="mobile-nav"
      aria-label={label}
      className={cn(mobileNavVariants({ variant, fixed, collapse }), className)}
      {...props}
    >
      {children ?? (
        <ul className="m-0 flex list-none items-stretch gap-1 p-0">
          {items?.map((item) => {
            const isActive = item.active ?? item.id === current
            return (
              <li key={item.id} className="flex min-w-0 flex-1">
                <a
                  data-slot="mobile-nav-link"
                  data-active={isActive || undefined}
                  href={item.disabled ? undefined : item.href}
                  aria-current={isActive ? "page" : undefined}
                  aria-disabled={item.disabled || undefined}
                  tabIndex={item.disabled ? -1 : undefined}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  onClick={(event) => {
                    if (item.disabled) {
                      event.preventDefault()
                      return
                    }
                    handleClick(item, event)
                  }}
                  className={cn(
                    mobileNavLinkVariants({ size, active: isActive }),
                    item.disabled && "pointer-events-none opacity-50",
                  )}
                >
                  {item.icon ? (
                    <span
                      className={cn(
                        "relative inline-flex items-center justify-center rounded-full px-3 py-1 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none [&_svg]:size-5",
                        isActive && "bg-muted text-brand",
                      )}
                    >
                      <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                        {item.icon}
                      </span>
                      {item.badge !== undefined && item.badge !== null ? (
                        <Badge
                          variant="secondary"
                          className="absolute -top-2 -right-3 h-4 px-1 text-xs"
                        >
                          {item.badge}
                        </Badge>
                      ) : null}
                    </span>
                  ) : null}
                  <span className="max-w-full truncate">{item.label}</span>
                  {!item.icon && item.badge !== undefined && item.badge !== null ? (
                    <Badge variant="secondary">{item.badge}</Badge>
                  ) : null}
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </nav>
  )
}

export { MobileNav }
