import * as React from "react"
import { HeatmapStrip } from "@kumi/ui/heatmap-strip"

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

const LOW = [0.1, 0.2, 0.15, 0.3, 0.25, 0.4, 0.2, 0.35, 0.2, 0.3]
const HIGH = [0.4, 0.7, 0.55, 0.9, 1, 0.75, 0.6, 0.95, 0.5, 0.8, 0.65, 0.85]

export default function HeatmapStripDemo() {
  const [hot, setHot] = React.useState(false)
  const [readout, setReadout] = React.useState("Hover a cell")
  const loop = useLivingLoop(() => setHot((current) => !current))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <HeatmapStrip
        values={hot ? HIGH : LOW}
        title="Request intensity"
        unit="load"
        onCellHover={(cell, index) => setReadout(`Cell ${index + 1}: ${Math.round(cell.value * 100)}%`)}
        onCellSelect={(cell, index) => {
          loop.handOver()
          setReadout(`Selected cell ${index + 1}: ${Math.round(cell.value * 100)}%`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {readout}
      </p>
    </div>
  )
}
