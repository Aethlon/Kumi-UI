import * as React from "react"

import { Button } from "@kumi/ui/button"
import { BenchmarkTable, type BenchmarkTableRun } from "@kumi/ui/benchmark-table"

const RUNS: BenchmarkTableRun[] = [
  {
    id: "baseline",
    label: "main",
    commit: "a1b2c3d",
    status: "passed",
    metrics: { render: 18.0, bundle: 214, ttfb: 92 },
  },
  {
    id: "pr-42",
    label: "pr-42",
    commit: "e4f5a6b",
    status: "passed",
    metrics: { render: 12.4, bundle: 209, ttfb: 88 },
  },
  {
    id: "pr-43",
    label: "pr-43",
    commit: "c7d8e9f",
    status: "failed",
    metrics: { render: 21.6, bundle: 260, ttfb: 101 },
  },
]

export default function BenchmarkTableExample() {
  const [runs, setRuns] = React.useState<BenchmarkTableRun[]>(RUNS)
  const [ascending, setAscending] = React.useState(false)

  const toggleSort = () => {
    const next = !ascending
    setAscending(next)
    setRuns((prev) =>
      [...prev].sort((a, b) =>
        next
          ? (a.metrics.render ?? 0) - (b.metrics.render ?? 0)
          : (b.metrics.render ?? 0) - (a.metrics.render ?? 0),
      ),
    )
  }

  return (
    <div className="flex w-full max-w-2xl flex-col items-start gap-3">
      <BenchmarkTable
        runs={runs}
        baselineRunId="baseline"
        metricLabels={{ render: "Render ms", bundle: "Bundle KB", ttfb: "TTFB ms" }}
      />
      <Button type="button" size="sm" variant="outline" onClick={toggleSort}>
        Sort by render {ascending ? "descending" : "ascending"}
      </Button>
    </div>
  )
}
