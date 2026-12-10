import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentOrgChart } from "@kumi/ui/agent-org-chart"

const NODES = [
  { id: "maya", name: "Maya Chen", kind: "person" as const },
  { id: "atlas", name: "Atlas", kind: "agent" as const, reportsTo: "maya" },
  { id: "scout", name: "Scout", kind: "agent" as const, reportsTo: "atlas" },
  { id: "relay", name: "Relay", kind: "agent" as const, reportsTo: "atlas" },
  { id: "priya", name: "Priya Nair", kind: "person" as const, reportsTo: "atlas" },
]

const ESCALATIONS = [
  { from: "relay", to: "maya", reason: "Broke the heartbeat test twice in one run" },
  { from: "scout", to: "atlas", reason: "Needs a decision on the retry budget" },
  { from: "priya", to: "maya", reason: "Approval blocked the release window" },
]

/* Calm autoplay: moves the escalation route every 2.6s, pauses on hover/focus
   and hands over for good once the user selects a node. Reduced motion stays
   static. */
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

export default function AgentOrgChartDemo() {
  const [escalationIndex, setEscalationIndex] = React.useState(0)
  const living = useLivingDemo(() =>
    setEscalationIndex((current) => (current + 1) % ESCALATIONS.length),
  )

  return (
    <div {...living} className="w-full max-w-3xl">
      <AgentOrgChart nodes={NODES} escalation={ESCALATIONS[escalationIndex]} />
    </div>
  )
}
