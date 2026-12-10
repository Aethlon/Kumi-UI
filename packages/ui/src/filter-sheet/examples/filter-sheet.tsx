import * as React from "react"

import { FilterSheet } from "@kumi/ui/filter-sheet"

export default function FilterSheetDemo() {
  const [selected, setSelected] = React.useState<string[]>([])

  return (
    <div className="flex w-full min-w-0 flex-wrap items-center gap-3">
      <FilterSheet value={selected} onValueChange={(ids) => setSelected(ids)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ACTIVE / {selected.length === 0 ? "NONE" : selected.join(", ").toUpperCase()}
      </p>
    </div>
  )
}
