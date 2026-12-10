import * as React from "react"

import { HandoffTimeline, type HandoffEvent } from "@kumi/ui/handoff-timeline"

const EVENTS: HandoffEvent[] = [
  {
    id: "h1",
    from: "Atlas",
    to: "Scout",
    time: "09:12",
    state: "accepted",
    summary: "Initial plan and file map handed over.",
  },
  {
    id: "h2",
    from: "Scout",
    to: "Relay",
    time: "09:41",
    state: "accepted",
    summary: "Three files migrated; payment step flagged for review.",
  },
  {
    id: "h3",
    from: "Relay",
    to: "Atlas",
    time: "10:03",
    state: "pending",
    summary: "Waiting on a second look at the payment step.",
  },
]

const NEXT_STATE: Record<NonNullable<HandoffEvent["state"]>, NonNullable<HandoffEvent["state"]>> = {
  pending: "accepted",
  accepted: "declined",
  declined: "pending",
}
const LOOP_MS = 2600

/* Calm autoplay: cycles state every ~2.6s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function HandoffTimelineDemo() {
  const [events, setEvents] = React.useState(EVENTS)
  const { handOver, loopProps } = useLivingLoop(() => {
    setEvents((current) =>
      current.map((event, index) =>
        index === current.length - 1
          ? { ...event, state: NEXT_STATE[event.state ?? "pending"] }
          : event,
      ),
    )
  })

  return (
    <div
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
    >
      <HandoffTimeline title="Checkout refactor handoffs" events={events} />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Latest handoff · {events[events.length - 1]?.state ?? "pending"} · interact to hold
      </p>
    </div>
  )
}
