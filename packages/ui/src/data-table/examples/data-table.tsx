import * as React from "react"

import { DataTable } from "@kumi/ui/data-table"

const BASE_ROWS = [
  { relay: "#A013F", name: "Reflow oven M2", uptime: "99.2%" },
  { relay: "USR-2291", name: "Lathe spindle", uptime: "87.4%" },
  { relay: "#B77C2", name: "Conveyor belt 4", uptime: "100.0%" },
  { relay: "USR-3108", name: "Press station 9", uptime: "61.8%" },
  { relay: "#C0FFE", name: "Curing kiln 1", uptime: "92.1%" },
  { relay: "USR-0417", name: "Weld robot arm", uptime: "98.6%" },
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

export default function DataTableDemo() {
  const [cycle, setCycle] = React.useState(0)
  const loop = useLivingLoop(() => setCycle((current) => (current + 1) % 3))

  const rows =
    cycle === 0
      ? BASE_ROWS
      : cycle === 1
        ? BASE_ROWS.map((row) =>
            row.relay === "USR-2291" ? { ...row, uptime: "93.6%" } : row,
          )
        : BASE_ROWS.map((row) =>
            row.relay === "USR-3108" ? { ...row, uptime: "78.0%" } : row,
          )

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <DataTable
        caption="Relay telemetry"
        columns={[
          { key: "relay", label: "Relay", sortable: true },
          { key: "name", label: "Name", sortable: true },
          { key: "uptime", label: "Uptime", sortable: true },
        ]}
        rows={rows}
        pageSize={4}
        onRowAction={() => loop.handOver()}
      />
    </div>
  )
}
