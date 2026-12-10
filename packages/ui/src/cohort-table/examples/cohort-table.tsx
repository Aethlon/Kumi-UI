import * as React from "react"

import { CohortTable } from "@kumi/ui/cohort-table"
import type { CohortRow } from "@kumi/ui/cohort-table"

const ROWS: CohortRow[] = [
  { id: "jan", label: "Jan 2026", size: 1840, values: [100, 62, 48, 41, 37, 35] },
  { id: "feb", label: "Feb 2026", size: 2015, values: [100, 66, 52, 45, 40, null] },
  { id: "mar", label: "Mar 2026", size: 2230, values: [100, 70, 57, 49, null, null] },
  { id: "apr", label: "Apr 2026", size: 1980, values: [100, 74, 61, null, null, null] },
  { id: "may", label: "May 2026", size: 2410, values: [100, 78, null, null, null, null] },
  { id: "jun", label: "Jun 2026", size: 2265, values: [100, null, null, null, null, null] },
]

const PERIODS = ["Week 0", "Week 1", "Week 2", "Week 3", "Week 4", "Week 5"]

function CohortTableExample() {
  const [mode, setMode] = React.useState<"percent" | "users">("percent")
  const rows =
    mode === "percent"
      ? ROWS
      : ROWS.map((row) => ({
          ...row,
          values: row.values.map((value) =>
            value === null ? null : Math.round((row.size * value) / 100),
          ),
        }))

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <CohortTable
        label="Weekly retention by signup cohort"
        rows={rows}
        periods={PERIODS}
        formatValue={mode === "percent" ? (v) => `${v}%` : (v) => v.toLocaleString("en-US")}
      />
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "percent", label: "Percent retained" },
            { id: "users", label: "Users retained" },
          ] as const
        ).map((option) => {
          const active = mode === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMode(option.id)}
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
          Newer cohorts retain better
        </span>
      </div>
    </div>
  )
}

export { CohortTableExample }
export default CohortTableExample
