import * as React from "react"
import { SidebarSimple, Sparkle } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import {
  sidebarShellAsideVariants,
  sidebarShellVariants,
  type SidebarShellVariantProps,
} from "./sidebar-shell.variants"
import type { SidebarShellItem, SidebarShellProps } from "./sidebar-shell.types"

function SidebarShell({
  sections,
  sidebarLabel = "Sidebar",
  brand,
  brandName = "Kumi",
  footer,
  activeId: activeProp,
  defaultActiveId,
  onActiveChange,
  railVariant = "default",
  collapsible = true,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  variant,
  className,
  children,
  ...props
}: SidebarShellProps & SidebarShellVariantProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId,
  )
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed)
  const collapsed = collapsedProp ?? internalCollapsed

  const firstItem: SidebarShellItem | undefined = sections.find(
    (section) => section.items.length > 0,
  )?.items[0]
  const activeId = activeProp ?? internalActive ?? firstItem?.id

  function select(item: SidebarShellItem) {
    if (activeProp === undefined) setInternalActive(item.id)
    onActiveChange?.(item.id)
  }

  function toggle() {
    const next = !collapsed
    if (collapsedProp === undefined) setInternalCollapsed(next)
    onCollapsedChange?.(next)
  }

  const defaultBrand = (
    <span className="flex min-w-0 items-center gap-2.5">
      <span
        aria-hidden
        className="grid size-7 shrink-0 place-items-center rounded-lg bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25"
      >
        <Sparkle size={16} weight="light" />
      </span>
      {!collapsed ? (
        <span className="truncate text-sm font-normal text-foreground">{brandName}</span>
      ) : null}
    </span>
  )

  return (
    <div
      data-slot="sidebar-shell"
      data-collapsed={collapsed || undefined}
      data-active-id={activeId}
      className={cn(sidebarShellVariants({ variant }), className)}
      {...props}
    >
      <aside
        data-slot="sidebar-shell-rail"
        aria-label={sidebarLabel}
        data-rail-variant={railVariant}
        className={cn(
          sidebarShellAsideVariants({ variant: railVariant }),
          collapsed && "sm:w-16 sm:items-center sm:px-2",
        )}
      >
        <div className="flex w-full min-w-0 items-center justify-between gap-2">
          {brand ?? defaultBrand}
          {collapsible ? (
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-expanded={!collapsed}
              aria-label="Toggle sidebar rail"
              onClick={toggle}
              className="shrink-0 text-muted-foreground"
            >
              <SidebarSimple size={16} weight="light" aria-hidden />
            </Button>
          ) : null}
        </div>

        <nav aria-label={sidebarLabel} className="flex w-full min-w-0 flex-col gap-4">
          {sections.map((section) => (
            <div key={section.id} className="flex min-w-0 flex-col gap-1">
              {section.label && !collapsed ? (
                <p className="px-2 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                  {section.label}
                </p>
              ) : null}
              <ul className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const selected = item.id === activeId
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        data-slot="sidebar-shell-item"
                        aria-current={selected ? "page" : undefined}
                        aria-label={collapsed ? item.label : undefined}
                        onClick={() => select(item)}
                        className={cn(
                          "flex w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                          collapsed && "justify-center px-0",
                          selected
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                        )}
                      >
                        <span aria-hidden className="flex shrink-0 items-center">
                          {item.icon}
                        </span>
                        {!collapsed ? (
                          <>
                            <span className="min-w-0 flex-1 truncate">{item.label}</span>
                            {item.badge ? (
                              <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                                {item.badge}
                              </span>
                            ) : null}
                          </>
                        ) : null}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {footer && !collapsed ? (
          <div className="mt-auto w-full border-t border-border/35 pt-3">{footer}</div>
        ) : null}
      </aside>

      {children ? (
        <div data-slot="sidebar-shell-main" className="min-w-0 flex-1 p-4">
          {children}
        </div>
      ) : null}
    </div>
  )
}

export { SidebarShell }
