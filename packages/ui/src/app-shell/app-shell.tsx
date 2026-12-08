import * as React from "react"

import { cn } from "@kumi/utils"

function AppShell({
  className,
  sidebar,
  header,
  children,
}: {
  className?: string
  sidebar?: React.ReactNode
  header?: React.ReactNode
  children: React.ReactNode
}) {
  return (
    <div data-slot="app-shell" className={cn("flex min-h-svh w-full min-w-0 bg-background", className)}>
      {sidebar ? (
        <aside data-slot="app-shell-sidebar" className="hidden min-w-0 shrink-0 md:block">
          {sidebar}
        </aside>
      ) : null}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {header ? (
          <header data-slot="app-shell-header" className="shrink-0">
            {header}
          </header>
        ) : null}
        <main data-slot="app-shell-content" className="min-h-0 min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}

export { AppShell }
