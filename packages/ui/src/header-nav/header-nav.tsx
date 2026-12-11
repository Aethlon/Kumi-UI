import * as React from "react"
import { ArrowUpRightIcon as ArrowUpRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import type { HeaderNavProps } from "./header-nav.types"
import {
  headerNavLinkVariants,
  headerNavVariants,
  type HeaderNavLinkVariantProps,
  type HeaderNavVariantProps,
} from "./header-nav.variants"

type HeaderNavOwnProps = HeaderNavProps &
  HeaderNavVariantProps &
  Omit<HeaderNavLinkVariantProps, "active">

function HeaderNav({
  items,
  label = "Primary",
  activeId,
  defaultActiveId,
  onActiveChange,
  onNavigate,
  collapse,
  variant,
  size,
  className,
  children,
  ...props
}: HeaderNavOwnProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId ?? items?.find((item) => item.active)?.id ?? items?.[0]?.id,
  )
  const current = activeId ?? internalActive

  function handleClick(
    item: NonNullable<HeaderNavProps["items"]>[number],
    event: React.MouseEvent<HTMLAnchorElement>,
  ) {
    if (activeId === undefined) setInternalActive(item.id)
    onActiveChange?.(item.id)
    onNavigate?.(item, event)
  }

  return (
    <nav
      data-slot="header-nav"
      aria-label={label}
      className={cn(headerNavVariants({ collapse }), className)}
      {...props}
    >
      {children ?? (
        <ul className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
          {items?.map((item) => {
            const isActive = item.active ?? item.id === current
            return (
              <li key={item.id}>
                <a
                  data-slot="header-nav-link"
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
                    headerNavLinkVariants({ variant, size, active: isActive }),
                    item.disabled && "pointer-events-none opacity-50",
                  )}
                >
                  {item.icon}
                  {item.label}
                  {item.badge !== undefined && item.badge !== null ? (
                    <Badge variant="secondary">{item.badge}</Badge>
                  ) : null}
                  {item.external ? (
                    <ArrowUpRight size={12} weight="light" aria-hidden="true" />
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

export { HeaderNav }
