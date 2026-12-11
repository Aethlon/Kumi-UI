import * as React from "react"
import { CalendarHeatmap } from "@kumi/ui/calendar-heatmap"

function buildData(year: number, monthIndex: number) {
  const days = new Date(year, monthIndex + 1, 0).getDate()
  return Array.from({ length: days }, (_, index) => {
    const value = Math.round(Math.abs(Math.sin((index + 1) * 2.7)) * 12)
    return {
      date: `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`,
      value: index % 7 === 6 ? 0 : value,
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
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function CalendarHeatmapDemo() {
  const [offset, setOffset] = React.useState(0)
  const [readout, setReadout] = React.useState("Focus or select a day")
  const loop = useLivingLoop(() => setOffset((value) => (value + 1) % 3))
  const base = new Date(2026, 11, 1)
  const shown = new Date(base.getFullYear(), base.getMonth() + offset, 1)

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <CalendarHeatmap
        month={shown}
        data={buildData(shown.getFullYear(), shown.getMonth())}
        unit="events"
        onCellHover={(cell) => setReadout(cell ? `${cell.value} events` : "No events that day")}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        {readout}
      </p>
    </div>
  )
}
