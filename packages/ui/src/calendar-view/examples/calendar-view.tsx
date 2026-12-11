import * as React from "react"
import { CalendarView } from "@kumi/ui/calendar-view"
import type { CalendarViewEvent } from "@kumi/ui/calendar-view"

const EVENTS: CalendarViewEvent[] = [
  { id: "v1", date: "2026-12-08", title: "Firmware freeze", time: "10:00", tone: "sky" },
  { id: "v2", date: "2026-12-10", title: "Firmware review", time: "09:30", tone: "brand" },
  { id: "v3", date: "2026-12-10", title: "Relay audit", time: "14:00", tone: "emerald" },
  { id: "v4", date: "2026-12-18", title: "Maintenance window", time: "22:00", tone: "amber" },
  { id: "v5", date: "2026-12-24", title: "Holiday freeze begins", tone: "violet" },
]

const STAGES = ["2026-12-08", "2026-12-10", "2026-12-18", "2026-12-15", "2026-12-24"] as const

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

export function CalendarViewExample() {
  const [stage, setStage] = React.useState(1)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  return (
    <div {...loop.loopProps} className="w-full">
      <CalendarView
        events={EVENTS}
        defaultMonth="2026-12"
        today="2026-12-10"
        selectedDate={STAGES[stage]}
        onSelectDate={(date) => {
          loop.handOver()
          const index = STAGES.indexOf(date as (typeof STAGES)[number])
          if (index >= 0) setStage(index)
        }}
      />
    </div>
  )
}

export default CalendarViewExample
