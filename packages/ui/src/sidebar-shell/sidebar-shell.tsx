import * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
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
  const pack = useIconPack()
  const SparkleGlyph = resolveIcon("sparkle", pack)
  const PanelLeftCloseGlyph = resolveIcon("panel-left-close", pack)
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
        <SparkleGlyph size={16} />
      </span>
      <span
        aria-hidden={collapsed || undefined}
        className={cn(
          "truncate text-sm font-normal text-foreground",
          "transition-[max-width,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          collapsed ? "max-w-0 opacity-0" : "max-w-full opacity-100",
        )}
      >
        {brandName}
      </span>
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
          "motion-reduce:transition-none",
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
              <PanelLeftCloseGlyph size={16} aria-hidden />
            </Button>
          ) : null}
        </div>

        <nav aria-label={sidebarLabel} className="flex w-full min-w-0 flex-col gap-4">
          {sections.map((section) => (
            <div key={section.id} className="flex min-w-0 flex-col gap-1">
              {section.label ? (
                <p
                  aria-hidden={collapsed || undefined}
                  className={cn(
                    "overflow-hidden px-2 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase",
                    "transition-[max-height,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    collapsed ? "max-h-0 opacity-0" : "max-h-6 opacity-100",
                  )}
                >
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
                          "flex min-h-9 w-full min-w-0 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none",
                          "transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          "focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] max-sm:min-h-11",
                          collapsed && "justify-center gap-0 px-0",
                          selected
                            ? "bg-accent text-foreground"
                            : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                        )}
                      >
                        <span aria-hidden className="flex shrink-0 items-center">
                          {item.icon}
                        </span>
                        <span
                          data-slot="sidebar-shell-item-label"
                          aria-hidden={collapsed || undefined}
                          className={cn(
                            "flex min-w-0 flex-1 items-center gap-2 overflow-hidden",
                            "transition-[max-width,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                            collapsed ? "max-w-0 opacity-0" : "max-w-full opacity-100",
                          )}
                        >
                          <span className="min-w-0 flex-1 truncate">{item.label}</span>
                          {item.badge ? (
                            <span className="shrink-0 rounded-full bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                              {item.badge}
                            </span>
                          ) : null}
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {footer ? (
          <div
            aria-hidden={collapsed || undefined}
            inert={collapsed || undefined}
            className={cn(
              "mt-auto grid w-full overflow-hidden",
              "transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              collapsed
                ? "grid-rows-[0fr] opacity-0"
                : "grid-rows-[1fr] border-t border-border/35 pt-3 opacity-100",
            )}
          >
            <div className="min-h-0 overflow-hidden">{footer}</div>
          </div>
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
