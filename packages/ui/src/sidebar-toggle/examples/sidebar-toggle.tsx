import { useState } from "react"

import { SidebarToggle } from "@kumi/ui/sidebar-toggle"

export default function SidebarToggleExample() {
  const [expanded, setExpanded] = useState(true)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <SidebarToggle expanded={expanded} onExpandedChange={setExpanded} controlsId="demo-sidebar" />
        <SidebarToggle showLabel expanded={expanded} onExpandedChange={setExpanded} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          SIDEBAR · {expanded ? "OPEN" : "CLOSED"}
        </span>
      </div>
      <div className="flex min-w-0 gap-2">
        {expanded ? (
          <div
            id="demo-sidebar"
            className="w-36 shrink-0 rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground"
          >
            Sidebar content
          </div>
        ) : null}
        <div className="min-w-0 flex-1 rounded-lg border border-border/35 bg-muted/40 px-3 py-2 text-sm font-normal text-muted-foreground">
          Main content {expanded ? "with" : "without"} the sidebar visible.
        </div>
      </div>
      <SidebarToggle defaultExpanded={false} variant="quiet" size="sm" label="Small sidebar toggle" />
    </div>
  )
}
