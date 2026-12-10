import * as React from "react"

import { cn } from "@kumi/utils"
import { PanelLeftCloseIcon, PanelLeftOpenIcon } from "@kumi/icons"

import { Button } from "../button/button"

import {
  dashboardLayoutVariants,
  dashboardSidebarVariants,
  type DashboardLayoutVariantProps,
  type DashboardSidebarVariantProps,
} from "./dashboard-layout.variants"
import type { DashboardLayoutProps } from "./dashboard-layout.types"

function DashboardLayout({
  sidebar,
  header,
  footer,
  sidebarOpen,
  defaultSidebarOpen = true,
  onSidebarOpenChange,
  showSidebarToggle = false,
  sidebarLabel = "Sidebar",
  headerSticky = false,
  surface,
  side = "left",
  className,
  children,
  ...props
}: DashboardLayoutProps & DashboardLayoutVariantProps & DashboardSidebarVariantProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultSidebarOpen)
  const open = sidebarOpen ?? uncontrolledOpen

  // Presence: the rail stays mounted with data-closed while its exit tween
  // runs, so it never vanishes in one frame.
  const [railPresent, setRailPresent] = React.useState(open)
  React.useEffect(() => {
    if (open) {
      setRailPresent(true)
      return
    }
    if (!railPresent) return
    const timer = window.setTimeout(() => setRailPresent(false), 200)
    return () => window.clearTimeout(timer)
  }, [open, railPresent])

  const setOpen = (next: boolean) => {
    if (sidebarOpen === undefined) setUncontrolledOpen(next)
    onSidebarOpenChange?.(next)
  }

  const sidebarNode =
    sidebar && railPresent ? (
      <aside
        data-slot="dashboard-layout-sidebar"
        data-side={side}
        data-open={open ? "" : undefined}
        data-closed={open ? undefined : ""}
        aria-label={sidebarLabel}
        aria-hidden={open ? undefined : true}
        inert={open ? undefined : true}
        className={cn(
          dashboardSidebarVariants({ side }),
          "fixed inset-y-0 z-40 w-64 max-w-[85vw] shadow-[var(--shadow-modal)] transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] md:static md:z-auto md:w-60 md:shadow-none motion-reduce:transition-none",
          side === "left" ? "left-0" : "right-0",
          open
            ? "translate-x-0 opacity-100"
            : cn("pointer-events-none opacity-0", side === "left" ? "-translate-x-2" : "translate-x-2"),
        )}
      >
        {sidebar}
      </aside>
    ) : null

  return (
    <div data-slot="dashboard-layout" className={cn(dashboardLayoutVariants({ surface }), className)} {...props}>
      {side === "left" ? sidebarNode : null}
      <div data-slot="dashboard-layout-column" className="flex min-h-0 min-w-0 flex-1 flex-col">
        {showSidebarToggle ? (
          <div data-slot="dashboard-layout-toolbar" className="flex items-center gap-2 border-b border-border/35 px-3 py-2">
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label="Toggle sidebar"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="active:scale-[0.94] max-sm:size-11"
            >
              <span
                key={open ? "open" : "closed"}
                className="s02-pop-in inline-flex [animation-duration:var(--duration-tooltip-in)] motion-reduce:animate-none"
              >
                {open ? <PanelLeftCloseIcon aria-hidden /> : <PanelLeftOpenIcon aria-hidden />}
              </span>
            </Button>
            <span className="font-dotmatrix text-xs text-muted-foreground">
              SIDEBAR {open ? "OPEN" : "CLOSED"}
            </span>
          </div>
        ) : null}
        {header ? (
          <header
            data-slot="dashboard-layout-header"
            className={cn("shrink-0", headerSticky && "sticky top-0 z-30")}
          >
            {header}
          </header>
        ) : null}
        <main data-slot="dashboard-layout-main" className="min-h-0 min-w-0 flex-1">
          {children}
        </main>
        {footer ? (
          <footer data-slot="dashboard-layout-footer" className="shrink-0">
            {footer}
          </footer>
        ) : null}
      </div>
      {side === "right" ? sidebarNode : null}
    </div>
  )
}

export { DashboardLayout }
