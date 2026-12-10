import * as React from "react"

import { MatrixTable } from "@kumi/ui/matrix-table"

const ROWS = ["Search", "Exports", "Dashboards", "Alerts", "API keys"]
const COLUMNS = ["Free", "Starter", "Pro", "Enterprise"]
const VALUES: (number | null)[][] = [
  [92, 96, 99, 100],
  [18, 44, 71, 88],
  [6, 29, 63, 84],
  [2, 15, 47, 79],
  [0, 8, 31, 76],
]

function MatrixTableExample() {
  const [normalize, setNormalize] = React.useState<"global" | "row">("global")

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <MatrixTable
        label="Weekly active usage by feature and plan (%)"
        cornerLabel="Feature"
        rowLabels={ROWS}
        columnLabels={COLUMNS}
        values={VALUES}
        normalize={normalize}
        formatValue={(v) => `${v}%`}
      />
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "global", label: "Scale: whole grid" },
            { id: "row", label: "Scale: per row" },
          ] as const
        ).map((option) => {
          const active = normalize === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setNormalize(option.id)}
              className={
                active
                  ? "rounded-lg border border-border/35 bg-foreground px-2.5 py-1.5 text-xs font-normal text-background transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                  : "rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
              }
            >
              {option.label}
            </button>
          )
        })}
        <span className="ml-auto font-dotmatrix text-xs text-muted-foreground tabular-nums">
          Hover a cell to trace its row and column
        </span>
      </div>
    </div>
  )
}

export { MatrixTableExample }
export default MatrixTableExample
