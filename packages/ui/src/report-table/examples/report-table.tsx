import * as React from "react"

import { ReportTable } from "@kumi/ui/report-table"
import type { ReportTableColumn, ReportTableRow } from "@kumi/ui/report-table"

const COLUMNS: ReportTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const PERIODS: {
  subtitle: string
  generatedAt: string
  summary: string
  rows: ReportTableRow[]
}[] = [
  {
    subtitle: "All relays, last 24 hours",
    generatedAt: "10 Dec 2026, 08:42",
    summary: "Fleet average 94.7%. One relay below target this period.",
    rows: [
      { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
      { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
      { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
      { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
    ],
  },
  {
    subtitle: "All relays, last 7 days",
    generatedAt: "10 Dec 2026, 08:42",
    summary: "Fleet average 95.8%. Lathe spindle recovered mid-week.",
    rows: [
      { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "98.6%" },
      { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "99.9%" },
      { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Live", uptime: "93.1%" },
      { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Paused", uptime: "91.4%" },
    ],
  },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== "Tab") setHandedOver(true)
    },
  }
}

export function ReportTableExample() {
  const [periodIndex, setPeriodIndex] = React.useState(0)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PERIODS.length
    setPeriodIndex(stageRef.current)
  })
  const period = PERIODS[periodIndex]

  return (
    <div {...loop} className="w-full">
      <ReportTable
        title="Relay uptime report"
        subtitle={period.subtitle}
        generatedAt={period.generatedAt}
        caption="Relay uptime"
        columns={COLUMNS}
        rows={period.rows}
        summary={period.summary}
      />
    </div>
  )
}

export default ReportTableExample
