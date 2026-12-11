import * as React from "react"

import { SortableTable } from "@kumi/ui/sortable-table"
import type {
  SortableTableColumn,
  SortableTableRow,
  SortableTableSortDirection,
} from "@kumi/ui/sortable-table"

const COLUMNS: SortableTableColumn[] = [
  { key: "relay", label: "Relay", kind: "mono", sortable: true },
  { key: "name", label: "Name", sortable: true },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right", sortable: true },
]

const ROWS: SortableTableRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%" },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%" },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%" },
  { id: "r4", relay: "#C0FFE", name: "Curing kiln 1", status: "Live", uptime: "92.1%" },
]

const STAGES: { key: string | null; dir: SortableTableSortDirection }[] = [
  { key: null, dir: "asc" },
  { key: "name", dir: "asc" },
  { key: "uptime", dir: "desc" },
  { key: "relay", dir: "asc" },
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

export function SortableTableExample() {
  const [key, setKey] = React.useState<string | null>(STAGES[0].key)
  const [dir, setDir] = React.useState<SortableTableSortDirection>(STAGES[0].dir)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setKey(STAGES[stageRef.current].key)
    setDir(STAGES[stageRef.current].dir)
  })

  return (
    <div {...loop} className="grid w-full gap-3">
      <SortableTable
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        sortKey={key}
        sortDirection={dir}
        onSortChange={(nextKey, nextDir) => {
          setKey(nextKey)
          setDir(nextDir)
        }}
      />
      <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        {key ? `Sorted by ${key} ${dir === "asc" ? "ascending" : "descending"}` : "Not sorted"}
      </p>
    </div>
  )
}

export default SortableTableExample
