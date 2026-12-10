import { useState } from "react"

import { CollapseToggle } from "@kumi/ui/collapse-toggle"

export default function CollapseToggleExample() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="grid w-full min-w-0 gap-2">
      <CollapseToggle
        label="Run details"
        expanded={expanded}
        onExpandedChange={setExpanded}
        controlsId="demo-details"
      />
      {expanded ? (
        <div
          id="demo-details"
          className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-muted-foreground"
        >
          Duration <span className="font-dotmatrix text-xs text-foreground">08:42</span> · 3 steps ·
          finished clean.
        </div>
      ) : (
        <p className="px-1 text-sm font-normal text-muted-foreground">
          Section collapsed — activate the toggle to reveal details.
        </p>
      )}
      <CollapseToggle label="Advanced options" defaultExpanded variant="quiet" size="sm" />
    </div>
  )
}
