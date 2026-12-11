import * as React from "react"

import { CompactTable } from "@kumi/ui/compact-table"
import type { CompactTableColumn, CompactTableRow } from "@kumi/ui/compact-table"

const COLUMNS: CompactTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "samples", label: "Samples", kind: "number", align: "right" },
]

const ROWS: CompactTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", samples: 1284 },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", samples: 942 },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", samples: 611 },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", samples: 870 },
  { id: "r5", relay: "#D11CE", name: "Weld robot arm", status: "Live", samples: 1105 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. The table itself is display
   only, so the loop alternates the full row set with the first three rows. */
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

export function CompactTableExample() {
  const [trimmed, setTrimmed] = React.useState(false)
  const loop = useLivingLoop(() => setTrimmed((current) => !current))
  const rows = trimmed ? ROWS.slice(0, 3) : ROWS

  return (
    <div {...loop.loopProps} className="w-full">
      <CompactTable caption="Relay telemetry, dense" columns={COLUMNS} rows={rows} />
    </div>
  )
}

export default CompactTableExample
