import * as React from "react"

import { GenerationHistory } from "@kumi/ui/generation-history"
import { Button } from "@kumi/ui/button"

function GenerationHistoryExample() {
  const [selected, setSelected] = React.useState<string>("")
  const [filterLabel, setFilterLabel] = React.useState("")

  return (
    <div className="flex w-full max-w-md min-w-0 flex-col gap-3">
      <GenerationHistory
        onSelect={(item) => setSelected(`${item.prompt} — seed ${item.seed ?? "—"}`)}
        onFilterChange={(f) => setFilterLabel(f === "all" ? "" : `Filtering: ${f}`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="ghost" onClick={() => setSelected("")}>Clear readout</Button>
        {filterLabel ? <span className="font-dotmatrix text-xs text-muted-foreground uppercase">{filterLabel}</span> : null}
      </div>
      <p aria-live="polite" className="min-h-5 font-dotmatrix text-xs text-muted-foreground">
        {selected ? selected.toUpperCase() : "SELECT A HISTORY ROW · FILTER WITH THE STATUS MENU"}
      </p>
    </div>
  )
}

export { GenerationHistoryExample }
export default GenerationHistoryExample
