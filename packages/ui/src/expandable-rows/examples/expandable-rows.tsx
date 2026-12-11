import * as React from "react"

import { ExpandableRows } from "@kumi/ui/expandable-rows"
import type { ExpandableRowsColumn, ExpandableRowsRow } from "@kumi/ui/expandable-rows"

const COLUMNS: ExpandableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: ExpandableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
]

const STAGES: readonly (readonly string[])[] = [["r1"], ["r1", "r2"], ["r3"], []]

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

export function ExpandableRowsExample() {
  const [expandedIds, setExpandedIds] = React.useState<readonly string[]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setExpandedIds(STAGES[stageRef.current])
  })

  return (
    <div className="w-full" {...loop}>
      <ExpandableRows
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        expandedIds={expandedIds}
        onExpandedChange={(ids) => setExpandedIds(ids)}
        renderExpanded={(row) => (
          <p>
            {String(row.name)} detail for relay <span className="font-dotmatrix">{String(row.relay)}</span>: uptime{" "}
            <span className="font-dotmatrix">{String(row.uptime)}</span>, last inspected this morning with no faults open.
          </p>
        )}
      />
    </div>
  )
}

export default ExpandableRowsExample
