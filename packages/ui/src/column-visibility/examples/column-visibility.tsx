import * as React from "react"

import { ColumnVisibility } from "@kumi/ui/column-visibility"
import type { ColumnVisibilityColumn, ColumnVisibilityRow } from "@kumi/ui/column-visibility"

const COLUMNS: ColumnVisibilityColumn[] = [
  { key: "relay", label: "Relay", kind: "mono", hideable: false },
  { key: "name", label: "Name" },
  { key: "status", label: "Status", kind: "status" },
  { key: "uptime", label: "Uptime", kind: "number", align: "right" },
  { key: "samples", label: "Samples", kind: "number", align: "right" },
]

const ROWS: ColumnVisibilityRow[] = [
  { id: "r1", relay: "#A013F", name: "Reflow oven M2", status: "Live", uptime: "99.2%", samples: 1284 },
  { id: "r2", relay: "#B77C2", name: "Conveyor belt 4", status: "Live", uptime: "100.0%", samples: 942 },
  { id: "r3", relay: "USR-2291", name: "Lathe spindle", status: "Paused", uptime: "87.4%", samples: 611 },
]

/* Deterministic hidden-key states the autoplay cycles through. */
const HIDDEN_STEPS: string[][] = [["samples"], ["samples", "uptime"], [], ["status", "samples"]]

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

export function ColumnVisibilityExample() {
  const [hiddenKeys, setHiddenKeys] = React.useState<string[]>(HIDDEN_STEPS[0])
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % HIDDEN_STEPS.length
    setHiddenKeys(HIDDEN_STEPS[stepRef.current])
  })

  return (
    <div {...loop.loopProps} className="w-full">
      <ColumnVisibility
        caption="Relay telemetry"
        columns={COLUMNS}
        rows={ROWS}
        hiddenKeys={hiddenKeys}
        onHiddenKeysChange={(next) => {
          loop.handOver()
          setHiddenKeys([...next])
        }}
      />
    </div>
  )
}

export default ColumnVisibilityExample
