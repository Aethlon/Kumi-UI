import { cn } from "@kumi/utils"

import {
  layoutMainVariants,
  layoutVariants,
  type LayoutMainVariantProps,
  type LayoutVariantProps,
} from "./layout.variants"
import type { LayoutProps } from "./layout.types"

function Layout({
  header,
  sidebar,
  aside,
  footer,
  variant,
  arrangement,
  size,
  className,
  children,
  ...props
}: LayoutProps & LayoutVariantProps & LayoutMainVariantProps) {
  const isSidebarRight = arrangement === "sidebar-right"
  const hasSidebar = Boolean(sidebar)
  const hasAside = Boolean(aside)
  const hasColumns = hasSidebar || hasAside

  const sidebarRegion = hasSidebar ? (
    <aside
      data-slot="layout-sidebar"
      className="w-full shrink-0 border-b border-border/35 bg-muted/30 p-4 lg:w-64 lg:border-r lg:border-b-0"
    >
      {isSidebarRight ? (
        <div
          data-slot="layout-sidebar-inner"
          className="flex min-w-0 flex-col gap-3"
        >
          {sidebar}
        </div>
      ) : (
        sidebar
      )}
    </aside>
  ) : null

  const asideRegion = hasAside ? (
    <aside
      data-slot="layout-aside"
      className="w-full shrink-0 border-t border-border/35 bg-muted/30 p-4 lg:w-72 lg:border-t-0 lg:border-l"
    >
      {aside}
    </aside>
  ) : null

  const mainRegion = (
    <main
      data-slot="layout-main"
      className={layoutMainVariants({ size })}
    >
      {children}
    </main>
  )

  return (
    <div
      data-slot="layout"
      data-arrangement={arrangement ?? "stacked"}
      className={cn(layoutVariants({ variant, arrangement }), className)}
      {...props}
    >
      {header ? (
        <header
          data-slot="layout-header"
          className="flex min-w-0 flex-wrap items-center gap-3 border-b border-border/35 px-4 py-3"
        >
          {header}
        </header>
      ) : null}
      {isSidebarRight ? (
        <div data-slot="layout-columns" className="flex min-w-0 flex-col lg:flex-row">
          {mainRegion}
          {sidebarRegion}
          {asideRegion}
        </div>
      ) : hasColumns ? (
        <div data-slot="layout-columns" className="flex min-w-0 flex-col lg:flex-row">
          {sidebarRegion}
          {mainRegion}
          {asideRegion}
        </div>
      ) : (
        mainRegion
      )}
      {footer ? (
        <footer
          data-slot="layout-footer"
          className="flex min-w-0 flex-wrap items-center gap-3 border-t border-border/35 px-4 py-3 text-sm font-normal text-muted-foreground"
        >
          {footer}
        </footer>
      ) : null}
    </div>
  )
}

export { Layout }
