import { useState } from "react"

import { ViewSwitcher, type ViewMode } from "@kumi/ui/view-switcher"

const ROWS = ["Alpha run", "Beta build", "Gamma check", "Delta pass"]

export default function ViewSwitcherExample() {
  const [view, setView] = useState<ViewMode>("list")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ViewSwitcher value={view} onValueChange={setView} />
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          VIEW · {view.toUpperCase()}
        </span>
      </div>
      {view === "list" ? (
        <ul className="grid min-w-0 gap-1">
          {ROWS.map((row) => (
            <li
              key={row}
              className="rounded-lg border border-border/35 bg-card px-3 py-2 text-sm font-normal text-foreground"
            >
              {row}
            </li>
          ))}
        </ul>
      ) : (
        <ul className="grid grid-cols-2 gap-2">
          {ROWS.map((row) => (
            <li
              key={row}
              className="rounded-lg border border-border/35 bg-card px-3 py-4 text-sm font-normal text-foreground"
            >
              {row}
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <ViewSwitcher iconOnly size="sm" label="Icon view" />
        <ViewSwitcher disabled label="Disabled view" />
      </div>
    </div>
  )
}
