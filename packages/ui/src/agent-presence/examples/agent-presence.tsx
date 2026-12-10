import * as React from "react"
import { useReducedMotion } from "motion/react"

import { Button } from "@kumi/ui/button"
import { AgentPresence, type AgentPresenceValue } from "@kumi/ui/agent-presence"

const CYCLE: AgentPresenceValue[] = ["online", "busy", "idle", "offline"]

/* Calm autoplay: cycles connectivity every 2.6s, pauses on hover/focus and
   hands over for good once the user acts. Reduced motion stays static. */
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

export default function AgentPresenceExample() {
  const [index, setIndex] = React.useState(0)
  const presence = CYCLE[index % CYCLE.length]
  const living = useLivingDemo(() => setIndex((current) => (current + 1) % CYCLE.length))

  return (
    <div {...living} className="flex w-full max-w-md flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <AgentPresence presence={presence} />
        <AgentPresence presence={presence} detail={presence === "offline" ? "LAST SEEN 08:42" : "RELAY EU-1"} />
        <AgentPresence presence={presence} dotOnly />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-9 sm:min-h-7"
          onClick={() => setIndex((current) => (current + 1) % CYCLE.length)}
        >
          Cycle presence
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {presence}
        </span>
      </div>
    </div>
  )
}
