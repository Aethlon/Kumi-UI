import * as React from "react"

import { VirtualGrid, type VirtualGridRowData } from "@kumi/ui/virtual-grid"

const ROW_COUNT = 1000
const ROW_HEIGHT = 37
const VIEWPORT_HEIGHT = 320

function makeRows(count: number): VirtualGridRowData[] {
  return Array.from({ length: count }, (_, index) => {
    const n = index + 1
    return {
      id: `row-${n}`,
      values: {
        index: `#${String(n).padStart(4, "0")}`,
        name: `Relay ${((n - 1) % 12) + 1} \u00b7 station ${n}`,
        status: n % 7 === 0 ? "Standby" : "Online",
        uptime: `${(97 + ((n * 13) % 300) / 100).toFixed(1)}%`,
      },
    }
  })
}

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
      onWheelCapture: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function VirtualGridExample() {
  const rootRef = React.useRef<HTMLDivElement>(null)
  const rows = React.useMemo(() => makeRows(ROW_COUNT), [])
  const loop = useLivingLoop(() => {
    const viewport = rootRef.current?.querySelector<HTMLElement>('[data-slot="virtual-grid-viewport"]')
    if (!viewport) return
    const maxScroll = Math.max(0, ROW_COUNT * ROW_HEIGHT - VIEWPORT_HEIGHT)
    const next = viewport.scrollTop + VIEWPORT_HEIGHT
    viewport.scrollTop = next > maxScroll ? 0 : next
    // jsdom (and some embedded webviews) do not fire a scroll event for a
    // programmatic jump; dispatching the same state change is harmless in
    // browsers, where the native event would carry the identical value.
    viewport.dispatchEvent(new Event("scroll", { bubbles: true }))
  })

  return (
    <div {...loop.loopProps} ref={rootRef} className="flex w-full max-w-full flex-col gap-3">
      <VirtualGrid
        caption="Relay telemetry \u00b7 scroll the grid"
        columns={[
          { key: "index", label: "#" },
          { key: "name", label: "Relay" },
          { key: "status", label: "Status" },
          { key: "uptime", label: "Uptime", align: "right" },
        ]}
        rows={rows}
      />
    </div>
  )
}

export default VirtualGridExample
