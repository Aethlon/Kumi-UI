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

const DATASETS = [
  { label: "Revenue by region and segment ($k)", groups: REVENUE },
  { label: "Deals by region and segment", groups: UNITS },
] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

function PivotTableExample() {
  const [datasetIndex, setDatasetIndex] = React.useState(0)
  const loop = useLivingLoop(() => {
    setDatasetIndex((value) => (value + 1) % DATASETS.length)
  })
  const dataset = DATASETS[datasetIndex % DATASETS.length]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-2xl gap-4">
      <PivotTable
        label={dataset.label}
        rowHeader="Segment"
        columns={["Q1", "Q2", "Q3", "Q4"]}
        groups={dataset.groups}
      />
    </div>
  )
}

export { PivotTableExample }
export default PivotTableExample
