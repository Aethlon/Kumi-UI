import * as React from "react"

import { EventStream, type StreamEvent } from "@kumi/ui/event-stream"

const SAMPLES: StreamEvent[] = [
  { id: "s1", title: "invoice.paid", time: "08:42", kind: "event", source: "billing" },
  { id: "s2", title: "Deploy finished", time: "08:43", kind: "success", source: "ci" },
  { id: "s3", title: "Latency above budget", time: "08:44", kind: "warning", source: "api" },
  { id: "s4", title: "Worker restarted", time: "08:45", kind: "info", source: "runtime" },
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

export default function EventStreamDemo() {
  const [events, setEvents] = React.useState<StreamEvent[]>(SAMPLES.slice(0, 2))
  const countRef = React.useRef(2)

  const loop = useLivingLoop(() => {
    const next = SAMPLES[countRef.current % SAMPLES.length] as StreamEvent
    const event = { ...next, id: `${next.id}-${countRef.current}` }
    countRef.current += 1
    setEvents((prev) => [...prev, event].slice(-4))
  })

  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <EventStream events={events} onClear={() => setEvents([])} title="Production events" />
    </div>
  )
}
