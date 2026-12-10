import * as React from "react"
import { SidebarSimple } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"

import { sidebarLayoutVariants, type SidebarLayoutVariantProps } from "./sidebar-layout.variants"
import type { SidebarLayoutProps, SidebarLayoutWidth } from "./sidebar-layout.types"

const WIDTH_CLASSES: Record<SidebarLayoutWidth, string> = {
  sm: "sm:w-52",
  default: "sm:w-64",
  lg: "sm:w-72",
}

function SidebarLayout({
  sidebar,
  sidebarLabel = "Sidebar",
  sidebarMeta,
  header,
  position = "start",
  width = "default",
  collapsible = false,
  collapsed: collapsedProp,
  defaultCollapsed = false,
  onCollapsedChange,
  variant,
  className,
  children,
  ...props
}: SidebarLayoutProps & SidebarLayoutVariantProps) {
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed)
  const collapsed = collapsedProp !== undefined ? collapsedProp : internalCollapsed

  function toggle() {
    const next = !collapsed
    if (collapsedProp === undefined) setInternalCollapsed(next)
    onCollapsedChange?.(next)
  }

  const rail = (
    <aside
      data-slot="sidebar-layout-sidebar"
      aria-label={sidebarLabel}
      data-collapsed={collapsed || undefined}
      className={cn(
        "flex w-full min-w-0 shrink-0 flex-col gap-3 border-b border-border/35 p-3 sm:border-b-0 sm:border-e",
        position === "end" && "sm:border-e-0 sm:border-s",
        WIDTH_CLASSES[width],
        collapsed && "sm:w-16 sm:items-center sm:px-2",
      )}
    >
      <div className="flex w-full min-w-0 items-center justify-between gap-2">
        {!collapsed && sidebarMeta ? (
          <span className="truncate font-dotmatrix text-xs text-muted-foreground uppercase">
            {sidebarMeta}
          </span>
        ) : (
          <span aria-hidden="true" className="size-7" />
        )}
        {collapsible ? (
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-expanded={!collapsed}
            aria-label="Toggle sidebar"
            onClick={toggle}
            className="focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <SidebarSimple size={16} weight="light" aria-hidden />
          </Button>
        ) : null}
      </div>
      {collapsed ? null : <div className="min-w-0">{sidebar}</div>}
    </aside>
  )

  return (
    <div
      data-slot="sidebar-layout"
      data-position={position}
      data-collapsed={collapsed || undefined}
      className={cn(sidebarLayoutVariants({ variant }), className)}
      {...props}
    >
      {position === "start" ? rail : null}
      <div className="flex min-w-0 flex-1 flex-col">
        {header ? (
          <div
            data-slot="sidebar-layout-header"
            className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-border/35 px-4 py-3"
          >
            {header}
          </div>
        ) : null}
        <div data-slot="sidebar-layout-main" className="min-w-0 flex-1 p-4">
          {children}
        </div>
      </div>
      {position === "end" ? rail : null}
    </div>
  )
}

export { SidebarLayout }
