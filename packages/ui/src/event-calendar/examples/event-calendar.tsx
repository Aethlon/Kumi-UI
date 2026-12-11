import * as React from "react"

import { EventCalendar } from "@kumi/ui/event-calendar"

const today = new Date()
function iso(offset: number) {
  const d = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`
}

const EVENTS = [
  { date: iso(0), title: "Relay maintenance window", time: "03:00" },
  { date: iso(0), title: "Run #2048 review", time: "09:30" },
  { date: iso(2), title: "Deploy REV 2.5.0", time: "14:00" },
  { date: iso(5), title: "Telemetry audit", time: "10:00" },
]

const OFFSETS = [0, 2, 5] as const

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

export default function EventCalendarDemo() {
  const hostRef = React.useRef<HTMLDivElement | null>(null)
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % OFFSETS.length
    const offset = OFFSETS[indexRef.current] ?? 0
    const targetDay = new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset).getDate()
    const buttons = hostRef.current?.querySelectorAll<HTMLButtonElement>(
      '[data-slot="event-calendar"] button[aria-pressed]',
    )
    buttons?.[targetDay - 1]?.click()
  })

  return (
    <div ref={hostRef} {...loop.loopProps} className="w-full min-w-0">
      <EventCalendar events={EVENTS} />
    </div>
  )
}
