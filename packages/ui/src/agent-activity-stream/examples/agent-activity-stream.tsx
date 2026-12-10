import * as React from "react"

import { AgentActivityStream, type ActivityEvent } from "@kumi/ui/agent-activity-stream"
import { Button } from "@kumi/ui/button"

const SEED: ActivityEvent[] = [
  { time: "08:41:32", label: "Dispatch — playbook PB-09 compiled", actor: "ORCHESTRATOR" },
  { time: "08:41:40", label: "Vector search — 128 chunks retrieved", actor: "EXPLORER", live: true },
  { time: "08:41:43", label: "fetch_telemetry on RELAY-0420", actor: "BUILDER" },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentActivityStreamDemo() {
  const [events, setEvents] = React.useState<ActivityEvent[]>(SEED)

  function pushEvent() {
    setEvents((current) => {
      const next = current.length
      return [
        ...current.slice(-5),
        {
          time: `08:41:${String(50 + next).padStart(2, "0")}`,
          label: next % 2 === 0 ? "Diff applied to workspace" : "Tool call settled",
          actor: next % 2 === 0 ? "BUILDER" : "RELAY",
          live: true,
        },
      ]
    })
  }

  const loop = useLivingLoop(pushEvent)

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <AgentActivityStream events={events} />
      <Button type="button" size="sm" variant="secondary" className="self-start" onClick={pushEvent}>
        Push event
      </Button>
    </div>
  )
}
