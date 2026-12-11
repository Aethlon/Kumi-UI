import * as React from "react"

import { cn } from "@kumi/utils"

import { NavGroup } from "../nav-group/nav-group"
import { NavItem } from "../nav-item/nav-item"
import { Separator } from "../separator/separator"
import type { DrawerNavGroup, DrawerNavLink, DrawerNavProps } from "./drawer-nav.types"
import { drawerNavVariants, type DrawerNavVariantProps } from "./drawer-nav.variants"

function firstActiveId(groups?: DrawerNavGroup[], items?: DrawerNavLink[]): string | undefined {
  const all = groups
    ? groups.flatMap((group) => group.links)
    : (items ?? [])
  return all.find((link) => link.active)?.id ?? all[0]?.id
}

function DrawerNav({
  groups,
  items,
  label = "Drawer",
  title,
  description,
  actions,
  footer,
  activeId,
  defaultActiveId,
  onActiveChange,
  onNavigate,
  variant,
  size,
  className,
  children,
  ...props
}: DrawerNavProps & DrawerNavVariantProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId ?? firstActiveId(groups, items),
  )
  const current = activeId ?? internalActive

  function handleClick(link: DrawerNavLink, event: React.MouseEvent<HTMLAnchorElement>) {
    if (activeId === undefined) setInternalActive(link.id)
    onActiveChange?.(link.id)
    onNavigate?.(link, event)
  }

  function renderLinks(links: DrawerNavLink[], listLabel?: React.ReactNode) {
    return (
      <ul
        className="m-0 grid list-none gap-1 p-0"
        aria-label={typeof listLabel === "string" ? listLabel : undefined}
      >
        {links.map((link) => {
          const isActive = link.active ?? link.id === current
          return (
            <li key={link.id}>
              <NavItem
                href={link.href}
                icon={link.icon}
                description={link.description}
                badge={link.badge}
                external={link.external}
                disabled={link.disabled}
                active={isActive}
                size={size}
                onClick={(event) => {
                  if (link.disabled) return
                  handleClick(link, event)
                }}
              >
                {link.label}
              </NavItem>
            </li>
          )
        })}
      </ul>
    )
  }

  const hasHeader = title !== undefined || description !== undefined || actions !== undefined

  return (
    <div
      data-slot="drawer-nav"
      data-active-id={current}
      className={cn(drawerNavVariants({ variant, size }), "flex flex-col overscroll-contain", className)}
      {...props}
    >
      {hasHeader ? (
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            {title ? (
              <p className="m-0 truncate text-sm font-normal text-foreground">{title}</p>
            ) : null}
            {description ? (
              <p className="m-0 truncate text-xs font-normal text-muted-foreground">
                {description}
              </p>
            ) : null}
          </div>
          {actions ? <div className="flex shrink-0 items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      <nav aria-label={label} data-slot="drawer-nav-landmark" className="min-w-0">
        {children ??
          (groups ? (
            <div className="grid gap-3">
              {groups.map((group, index) =>
                group.label ? (
                  <NavGroup
                    key={group.id}
                    label={group.label}
                    icon={group.icon}
                    badge={group.badge}
                    open={group.open}
                    defaultOpen={group.defaultOpen ?? index === 0}
                  >
                    {renderLinks(group.links, group.label)}
                  </NavGroup>
                ) : (
                  <div key={group.id}>{renderLinks(group.links)}</div>
                ),
              )}
            </div>
          ) : (
            renderLinks(items ?? [])
          ))}
      </nav>
      {footer ? (
        <div className="mt-3">
          <Separator className="mb-3 bg-border/35" />
          {footer}
        </div>
      ) : null}
    </div>
  )
}

export { DrawerNav }
