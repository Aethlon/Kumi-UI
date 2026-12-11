import * as React from "react"

import { DetailRows } from "@kumi/ui/detail-rows"
import type { DetailRowsColumn, DetailRowsRow } from "@kumi/ui/detail-rows"

const COLUMNS: DetailRowsColumn[] = [
  { key: "relay", label: "Relay", kind: "mono" },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
]

const ROWS: DetailRowsRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%", note: "Zone 3 running 2 degrees hot. Watch the next soak cycle." },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%", note: "Belt swap scheduled for Friday after the last shift." },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%", note: "Spindle vibration above threshold since 07:15." },
]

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

export function DetailRowsExample() {
  const [selected, setSelected] = React.useState<string | null>("r1")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % ROWS.length
    setSelected(ROWS[indexRef.current]?.id ?? null)
  })

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <DetailRows
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        selectedId={selected}
        onRowSelect={(row) => {
          loop.handOver()
          setSelected(row.id)
        }}
        renderDetail={(row) => <p>{String(row.note)}</p>}
      />
      <p className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
        Selected: {selected ?? "none"}
      </p>
    </div>
  )
}

export default DetailRowsExample
