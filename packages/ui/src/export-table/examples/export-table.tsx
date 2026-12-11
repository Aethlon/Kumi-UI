import * as React from "react"

import { ExportTable } from "@kumi/ui/export-table"
import type { ExportTableColumn, ExportTableRow } from "@kumi/ui/export-table"

const COLUMNS: ExportTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExportTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
]

const ROW_SETS: ExportTableRow[][] = [
  ROWS,
  [...ROWS, { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" }],
  ROWS.slice(0, 2),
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
    onKeyDown: () => setHandedOver(true),
  }
}

export function ExportTableExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % ROW_SETS.length))

  return (
    <div className="w-full" {...loop}>
      <ExportTable caption="Relay telemetry export" columns={COLUMNS} rows={ROW_SETS[stage]} />
    </div>
  )
}

export default ExportTableExample
