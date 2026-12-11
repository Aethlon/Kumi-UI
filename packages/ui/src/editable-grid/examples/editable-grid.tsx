import * as React from "react"

import { EditableGrid, type EditableGridRow } from "@kumi/ui/editable-grid"

const INITIAL: EditableGridRow[] = [
  { id: "r1", values: { name: "Reflow oven M2", zone: "Hall A", owner: "Maintenance" } },
  { id: "r2", values: { name: "Lathe spindle S2", zone: "Hall B", owner: "Machining" } },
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

export function EditableGridExample() {
  const [rows, setRows] = React.useState(INITIAL)
  const [cycle, setCycle] = React.useState(0)
  const loop = useLivingLoop(() => setCycle((current) => (current + 1) % 3))

  const shownRows =
    cycle === 0
      ? rows
      : rows.map((row) =>
          row.id === "r2"
            ? {
                ...row,
                values: {
                  ...row.values,
                  zone: cycle === 1 ? "Hall C" : "Hall B",
                  owner: cycle === 1 ? "Maintenance" : "Machining",
                },
              }
            : row,
        )

  const save = (next: EditableGridRow) =>
    new Promise<void>((resolve) => {
      window.setTimeout(() => {
        setRows((current) => current.map((row) => (row.id === next.id ? next : row)))
        resolve()
      }, 500)
    })

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <EditableGrid
        caption="Assets · edit a row, then save"
        columns={[
          { key: "name", label: "Name" },
          { key: "zone", label: "Zone" },
          { key: "owner", label: "Owner" },
        ]}
        rows={shownRows}
        onSave={save}
      />
    </div>
  )
}

export default EditableGridExample
