import * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { SidebarLayout } from "../sidebar-layout/sidebar-layout"
import {
  dashboardShellVariants,
  type DashboardShellVariantProps,
} from "./dashboard-shell.variants"
import type { DashboardNavItem, DashboardShellProps } from "./dashboard-shell.types"

function DashboardShell({
  navItems = [],
  sidebar,
  sidebarLabel = "Dashboard navigation",
  brandLabel = "Workspace",
  brand,
  brandName = "Kumi",
  user,
  footer,
  header,
  headerMeta,
  activeId: activeProp,
  defaultActiveId,
  onActiveChange,
  onNavigate,
  collapsible = true,
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  variant,
  className,
  children,
  ...props
}: DashboardShellProps & DashboardShellVariantProps) {
  const [internalActive, setInternalActive] = React.useState<string | undefined>(
    defaultActiveId,
  )
  const activeId = activeProp ?? internalActive ?? navItems[0]?.id
  const activeItem: DashboardNavItem | undefined = navItems.find(
    (item) => item.id === activeId,
  )
  const pack = useIconPack()
  const SparkleGlyph = resolveIcon("sparkle", pack)

  function select(item: DashboardNavItem) {
    if (activeProp === undefined) setInternalActive(item.id)
    onActiveChange?.(item.id)
    onNavigate?.(item.id)
  }

  const defaultBrand = (
    <span className="flex min-w-0 items-center gap-2.5 px-1">
      <span
        aria-hidden
        className="grid size-7 shrink-0 place-items-center rounded-lg bg-rx-sky/12 text-rx-sky ring-1 ring-rx-sky/25"
      >
        <SparkleGlyph size={16} />
      </span>
      <span className="truncate text-sm font-normal text-foreground">{brandName}</span>
    </span>
  )

  const rail =
    sidebar ?? (
      <div className="flex min-w-0 flex-col gap-4">
        {brand ?? defaultBrand}
        <nav aria-label={sidebarLabel} className="flex flex-col gap-1">
          {navItems.map((item) => {
            const selected = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                data-slot="dashboard-shell-nav-item"
                data-active={selected || undefined}
                aria-current={selected ? "page" : undefined}
                onClick={() => select(item)}
                className={cn(
                  "relative flex min-h-11 items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-sm font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] before:absolute before:inset-y-2 before:start-0 before:w-0.5 before:origin-center before:scale-y-0 before:rounded-full before:bg-brand before:transition-transform before:duration-200 before:ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-0",
                  selected
                    ? "bg-accent text-foreground before:scale-y-100"
                    : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
                )}
              >
                <span aria-hidden className="flex shrink-0 items-center">
                  {item.icon}
                </span>
                <span className="min-w-0 flex-1 truncate">{item.label}</span>
              </button>
            )
          })}
        </nav>
        {user ? <div className="border-t border-border/35 pt-3">{user}</div> : null}
        {footer}
      </div>
    )

  const defaultHeader = (
    <>
      <span
        key={activeId}
        className="s02-pop-in min-w-0 truncate text-sm font-normal text-foreground [animation-duration:var(--duration-tooltip-in)] motion-reduce:animate-none"
      >
        {activeItem?.label ?? "Dashboard"}
      </span>
      {headerMeta ? (
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground uppercase">
          {headerMeta}
        </span>
      ) : null}
    </>
  )

  return (
    <div
      data-slot="dashboard-shell"
      data-active-id={activeId}
      className={cn(dashboardShellVariants({ variant }), className)}
      {...props}
    >
      <SidebarLayout
        variant={variant}
        collapsible={collapsible}
        collapsed={collapsed}
        defaultCollapsed={defaultCollapsed}
        onCollapsedChange={onCollapsedChange}
        sidebarMeta={brandLabel}
        sidebarLabel={sidebarLabel}
        sidebar={rail}
        header={header ?? defaultHeader}
      >
        {children}
      </SidebarLayout>
    </div>
  )
}

export { DashboardShell }
