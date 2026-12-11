import * as React from "react"

import { TimelineView } from "@kumi/ui/timeline-view"
import type { TimelineViewEvent } from "@kumi/ui/timeline-view"

const EVENTS: TimelineViewEvent[] = [
  { id: "e1", title: "Deploy started", time: "08:12", description: "Rolling out relay firmware to the canary group.", status: "complete", meta: "Relay #A013F" },
  { id: "e2", title: "Canary healthy", time: "08:31", description: "Error rate flat for ten minutes.", status: "active", meta: "Relay #B77C2" },
  { id: "e3", title: "Full rollout", time: "09:00", description: "All relays promoted once the canary settles.", status: "pending" },
  { id: "e4", title: "Rollback checkpoint", time: "09:15", description: "Previous firmware kept warm for one hour.", status: "pending" },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay walks the selection down the event list.
   It pauses on hover/focus, hands over permanently on the first selection
   (click or keyboard), and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

export function TimelineViewExample() {
  const [index, setIndex] = React.useState(1)
  const { loopProps, handOver } = useLivingLoop(
    () => setIndex((current) => (current + 1) % EVENTS.length),
  )

  return (
    <div {...loopProps} className="w-full">
      <TimelineView
        title="Morning deploy"
        events={EVENTS}
        selectedId={EVENTS[index].id}
        onEventSelect={(event) => {
          handOver()
          setIndex(EVENTS.findIndex((candidate) => candidate.id === event.id))
        }}
      />
    </div>
  )
}

export default TimelineViewExample
