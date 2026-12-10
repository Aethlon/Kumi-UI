import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentRecap } from "@kumi/ui/agent-recap"

const ACTIVITY_SETS = [
  [3, 5, 4, 7, 6, 9, 8, 7, 10, 8, 6, 9],
  [8, 4, 9, 5, 7, 3, 10, 6, 8, 4, 9, 5],
  [5, 9, 6, 4, 8, 10, 5, 7, 3, 9, 6, 8],
]

/* Calm autoplay: rotates the background-cadence sample every 2.6s; the bars
   tween between heights. Pauses on hover/focus, hands over once the user acts.
   Reduced motion stays static. */
function useLivingDemo(tick: () => void, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  tickRef.current = tick

  React.useEffect(() => {
    if (reduceMotion || paused || handedOver) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [reduceMotion, paused, handedOver, intervalMs])

  return {
    "data-living": reduceMotion ? "static" : handedOver ? "handed-over" : paused ? "paused" : "playing",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function AgentRecapDemo() {
  const [setIndex, setSetIndex] = React.useState(0)
  const living = useLivingDemo(() =>
    setSetIndex((current) => (current + 1) % ACTIVITY_SETS.length),
  )

  return (
    <div {...living} className="w-full max-w-3xl">
      <AgentRecap
        timeAway="2H 14M"
        activity={ACTIVITY_SETS[setIndex]}
        needsYou={[
          {
            id: "deploy",
            label: "Approve production deploy of RELAY-0420",
            detail: "RELAY-0420 · 2 FILES",
          },
          {
            id: "purge",
            label: "Confirm purge of 90-day telemetry",
            detail: "RETENTION · 1.2 GB",
          },
        ]}
        failed={[
          {
            id: "checkout",
            label: "Checkout suite timed out at step 3",
            detail: "RUN #4821 · 1 RETRY LEFT",
          },
          {
            id: "index",
            label: "Corpus index stopped at 62%",
            detail: "SCOUT · DISK PRESSURE",
          },
        ]}
        done={[
          { id: "eval", label: "Nightly eval sweep complete", detail: "PASS 94% · 18 MIN" },
          { id: "theme", label: "Token theme migration shipped", detail: "SHIPPED · V2.4.0" },
          { id: "patch", label: "Heartbeat patch applied", detail: "RELAY.TS · +3 −1" },
        ]}
      />
    </div>
  )
}
