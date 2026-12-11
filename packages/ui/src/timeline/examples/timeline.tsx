import * as React from "react"

import {
  Timeline,
  TimelineContent,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@kumi/ui/timeline"

const EVENTS = [
  { time: "08:41:32", title: "Dispatch", description: "Playbook PB-09 compiled from the vector store." },
  { time: "08:41:40", title: "Vector search", description: "128 chunks retrieved, relevance scoring." },
  { time: "08:41:43", title: "Tool call", description: "fetch_telemetry on RELAY-0420." },
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: the running marker advances one step at a time, settling
   finished steps behind it. It pauses on hover/focus, hands over permanently
   on the first interaction, and stays static under prefers-reduced-motion. */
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

export default function TimelineDemo() {
  const [index, setIndex] = React.useState(1)
  const { loopProps } = useLivingLoop(() => setIndex((current) => (current + 1) % EVENTS.length))

  return (
    <div {...loopProps}>
      <Timeline className="max-w-md">
        {EVENTS.map((event, eventIndex) => (
          <TimelineItem key={event.title}>
            <TimelineMarker
              {...(eventIndex < index ? { "data-complete": true } : {})}
              {...(eventIndex === index ? { "data-running": true } : {})}
            />
            <TimelineContent>
              <TimelineTime>{event.time}</TimelineTime>
              <TimelineTitle>
                {event.title}
                {eventIndex === index ? <span className="sr-only"> (running)</span> : null}
                {eventIndex < index ? <span className="sr-only"> (complete)</span> : null}
              </TimelineTitle>
              <TimelineDescription>{event.description}</TimelineDescription>
            </TimelineContent>
          </TimelineItem>
        ))}
      </Timeline>
    </div>
  )
}
