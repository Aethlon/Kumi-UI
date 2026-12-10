import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentOverlapMap } from "@kumi/ui/agent-overlap-map"

const CONFLICTS = [
  {
    id: "c1",
    resource: "checkout/retry.ts",
    agents: ["Patcher", "Refactor"],
    urgency: "critical" as const,
    summary: "Both branches rewrite backoff cap in lines 40–68.",
  },
  {
    id: "c2",
    resource: "packages/tokens/index.css",
    agents: ["DesignSys", "Docs"],
    urgency: "high" as const,
    summary: "Concurrent updates to root radius variable.",
  },
  {
    id: "c3",
    resource: "README.md",
    agents: ["Docs", "Release"],
    urgency: "low" as const,
    summary: "Changelog bump overlaps install table.",
  },
]

/* Calm autoplay: clears one collision at a time every 2.6s, then restores the
   set. Pauses on hover/focus, hands over for good once the user arbitrates.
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

export default function AgentOverlapMapDemo() {
  const [round, setRound] = React.useState(0)
  const living = useLivingDemo(() =>
    setRound((current) => (current + 1) % (CONFLICTS.length + 1)),
  )
  const visible =
    round === 0
      ? CONFLICTS
      : CONFLICTS.filter((_, index) => index !== (round - 1) % CONFLICTS.length)

  return (
    <div {...living} className="w-full max-w-xl">
      <AgentOverlapMap conflicts={visible} />
    </div>
  )
}
