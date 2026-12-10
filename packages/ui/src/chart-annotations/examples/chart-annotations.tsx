import * as React from "react"

import { ChartAnnotations, type ChartAnnotation } from "@kumi/ui/chart-annotations"

const ANNOTATIONS: ChartAnnotation[] = [
  { id: "n1", label: "Launch", description: "Q1 board shipped to beta", position: 14, meta: "MAR 12", tone: "sky" },
  { id: "n2", label: "Dip", description: "Ingest outage, 40 minutes", position: 44, meta: "APR 03 · -18%", tone: "rose" },
  { id: "n3", label: "Pricing", description: "New tiers announced", position: 68, meta: "MAY 21", tone: "amber" },
  { id: "n4", label: "Peak", description: "Record weekly runs", position: 90, meta: "JUN 09 · +31%", tone: "emerald" },
]

export function ChartAnnotationsExample() {
  const [selectedId, setSelectedId] = React.useState<string | undefined>("n2")
  const selected = ANNOTATIONS.find((annotation) => annotation.id === selectedId)
  return (
    <div className="flex w-full max-w-xl flex-col gap-3">
      <ChartAnnotations annotations={ANNOTATIONS} selectedId={selectedId} onSelect={(id) => setSelectedId(id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        SELECTED / {selected ? selected.label.toUpperCase() : "NONE"}
        {selected ? ` · ${selected.meta ?? ""}` : ""}
      </p>
    </div>
  )
}

export default ChartAnnotationsExample
