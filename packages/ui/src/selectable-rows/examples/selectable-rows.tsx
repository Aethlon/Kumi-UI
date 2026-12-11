import * as React from "react"

import { SelectableRows } from "@kumi/ui/selectable-rows"
import type { SelectableRowsColumn, SelectableRowsRow } from "@kumi/ui/selectable-rows"

const COLUMNS: SelectableRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: SelectableRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
]

const STAGES: string[][] = [["r1"], ["r1", "r3"], ["r1", "r2", "r3", "r4"], []]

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

export function SelectableRowsExample() {
  const [ids, setIds] = React.useState<string[]>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setIds(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full gap-3">
      <SelectableRows
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        selectedIds={ids}
        onSelectionChange={(next) => setIds(next)}
      />
      <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        Chosen: {ids.length ? ids.join(", ") : "none"}
      </p>
    </div>
  )
}

export default SelectableRowsExample
