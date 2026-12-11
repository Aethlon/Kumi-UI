import * as React from "react"

import { DataGrid, type DataGridRow } from "@kumi/ui/data-grid"

const INITIAL: DataGridRow[] = [
  { id: "r1", values: { name: "Reflow oven M2", status: "Online", uptime: "99.2%" } },
  { id: "r2", values: { name: "Lathe spindle S2", status: "Standby", uptime: "87.4%" } },
  { id: "r3", values: { name: "Conveyor belt 4", status: "Online", uptime: "100.0%" } },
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

export function DataGridExample() {
  const [rows, setRows] = React.useState(INITIAL)
  const [selected, setSelected] = React.useState<string[]>([])
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % 3
    const step = stepRef.current
    setRows((current) =>
      current.map((row) => {
        if (row.id === "r2") {
          return {
            ...row,
            values: { ...row.values, status: step === 1 ? "Online" : "Standby" },
          }
        }
        if (row.id === "r3") {
          return {
            ...row,
            values: { ...row.values, uptime: step === 2 ? "99.8%" : "100.0%" },
          }
        }
        return row
      }),
    )
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-full min-w-0 flex-col gap-2">
      <DataGrid
        caption="Relays · click a cell to edit"
        columns={[
          { key: "name", label: "Name" },
          { key: "status", label: "Status" },
          { key: "uptime", label: "Uptime", align: "right" },
        ]}
        rows={rows}
        selectable
        selectedIds={selected}
        onSelectionChange={(ids) => {
          loop.handOver()
          setSelected(ids)
        }}
        onChange={(next) => {
          loop.handOver()
          setRows(next)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" role="status">
        {selected.length} selected
      </p>
    </div>
  )
}

export default DataGridExample
