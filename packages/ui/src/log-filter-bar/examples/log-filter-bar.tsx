import * as React from "react"

import { LogFilterBar, type LogFilterBarLevel } from "@kumi/ui/log-filter-bar"

const COUNTS: Partial<Record<LogFilterBarLevel, number>> = {
  debug: 42,
  info: 128,
  success: 17,
  warn: 5,
  error: 2,
}

export default function LogFilterBarExample() {
  const [selected, setSelected] = React.useState<LogFilterBarLevel[]>(["info", "success", "warn", "error"])
  const [query, setQuery] = React.useState("")

  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <LogFilterBar
        selectedLevels={selected}
        onSelectedLevelsChange={setSelected}
        counts={COUNTS}
        query={query}
        onQueryChange={setQuery}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
        Showing: {selected.length > 0 ? selected.join(", ") : "nothing"}
        {query ? " · matching '" + query + "'" : ""}
      </p>
    </div>
  )
}
