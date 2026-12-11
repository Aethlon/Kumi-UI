import * as React from "react"

import { EventTable, type StreamEvent } from "@kumi/ui/event-table"

const QUEUE: StreamEvent[] = [
  { id: "v4", time: "10:12:40", kind: "message", title: "Comment added on atlas-web", actor: "s.rana" },
  { id: "v5", time: "10:15:02", kind: "deploy", title: "Release v2.4.2 promoted", actor: "deploy-bot", detail: "8 services · 0 rollbacks" },
  { id: "v6", time: "10:18:37", kind: "deleted", title: "Legacy feature flag removed", actor: "m.osman" },
]

const INITIAL: StreamEvent[] = [
  { id: "v1", time: "09:58:11", kind: "created", title: "Project atlas-web created", actor: "jenit@aethlon.dev" },
  { id: "v2", time: "10:01:45", kind: "updated", title: "Budget updated to $12,400", actor: "s.rana", detail: "Q1 → Q2 plan" },
  { id: "v3", time: "10:07:29", kind: "system", title: "Nightly reconciliation finished", detail: "1,284 rows checked" },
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

export function EventTableExample() {
  const [events, setEvents] = React.useState<StreamEvent[]>(INITIAL)
  const loop = useLivingLoop(() => {
    setEvents((current) => {
      if (current.length >= INITIAL.length + QUEUE.length) return INITIAL
      const next = QUEUE[current.length - INITIAL.length]
      return next ? [...current, next] : current
    })
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-full min-w-0 flex-col gap-3">
      <EventTable events={events} caption="atlas-web activity" />
    </div>
  )
}

export default EventTableExample
