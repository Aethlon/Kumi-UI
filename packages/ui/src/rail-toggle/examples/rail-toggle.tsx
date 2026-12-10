import { useState } from "react"

import { RailToggle } from "@kumi/ui/rail-toggle"

const ITEMS = ["Home", "Runs", "Settings"]

export default function RailToggleExample() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <RailToggle expanded={expanded} onExpandedChange={setExpanded} controlsId="demo-rail" />
        <RailToggle showLabel expanded={expanded} onExpandedChange={setExpanded} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          RAIL · {expanded ? "EXPANDED" : "COLLAPSED"}
        </span>
      </div>
      <div
        id="demo-rail"
        className={`grid gap-1 rounded-lg border border-border/35 bg-card p-2 transition-[width] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none ${expanded ? "w-44" : "w-16"}`}
      >
        {ITEMS.map((item) => (
          <span
            key={item}
            className="truncate rounded-md px-2 py-1.5 text-sm font-normal text-foreground"
          >
            {expanded ? item : item.slice(0, 1)}
          </span>
        ))}
      </div>
    </div>
  )
}
