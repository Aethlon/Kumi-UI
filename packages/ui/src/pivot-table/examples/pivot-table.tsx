import * as React from "react"

import { PivotTable } from "@kumi/ui/pivot-table"
import type { PivotGroupDef } from "@kumi/ui/pivot-table"

const REVENUE: PivotGroupDef[] = [
  {
    label: "North America",
    rows: [
      { label: "Enterprise", values: [412, 438, 471, 502] },
      { label: "Mid-market", values: [286, 301, 318, 340] },
      { label: "SMB", values: [158, 171, 184, 197] },
    ],
  },
  {
    label: "Europe",
    rows: [
      { label: "Enterprise", values: [298, 311, 326, 349] },
      { label: "Mid-market", values: [204, 219, 231, 248] },
      { label: "SMB", values: [121, 129, 138, 147] },
    ],
  },
]

const UNITS: PivotGroupDef[] = [
  {
    label: "North America",
    rows: [
      { label: "Enterprise", values: [64, 71, 78, 83] },
      { label: "Mid-market", values: [212, 228, 241, 259] },
      { label: "SMB", values: [906, 964, 1012, 1079] },
    ],
  },
  {
    label: "Europe",
    rows: [
      { label: "Enterprise", values: [52, 57, 61, 66] },
      { label: "Mid-market", values: [168, 179, 190, 204] },
      { label: "SMB", values: [742, 781, 829, 876] },
    ],
  },
]

function PivotTableExample() {
  const [metric, setMetric] = React.useState<"revenue" | "units">("revenue")

  return (
    <div className="grid w-full max-w-2xl gap-4">
      <PivotTable
        label={metric === "revenue" ? "Revenue by region and segment ($k)" : "Deals by region and segment"}
        rowHeader="Segment"
        columns={["Q1", "Q2", "Q3", "Q4"]}
        groups={metric === "revenue" ? REVENUE : UNITS}
      />
      <div className="flex flex-wrap items-center gap-2">
        {(
          [
            { id: "revenue", label: "Revenue ($k)" },
            { id: "units", label: "Deals" },
          ] as const
        ).map((option) => {
          const active = metric === option.id
          return (
            <button
              key={option.id}
              type="button"
              aria-pressed={active}
              onClick={() => setMetric(option.id)}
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
      </div>
    </div>
  )
}

export { PivotTableExample }
export default PivotTableExample
