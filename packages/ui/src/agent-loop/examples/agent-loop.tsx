import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentLoop } from "@kumi/ui/agent-loop"

const BASE_STAGES = [
  { id: "plan", label: "Plan", agent: "Planner", duration: "1.4s", note: "Scoped 4 modified modules" },
  { id: "build", label: "Build", agent: "Coder", duration: "9.2s", note: "Applied retry cap in retry.ts" },
  { id: "qa", label: "QA", agent: "Tester", duration: "4.6s", note: "42/42 specs green" },
  { id: "review", label: "Review", agent: "Reviewer", duration: "2.1s", note: "Checking API backwards compat" },
  { id: "sec", label: "Security", agent: "Auditor", note: "Queued after review pass" },
]

/* Calm autoplay: advances the running stage every 2.6s and restarts the loop
   when every stage is done. Pauses on hover/focus, hands over once the user
   picks a stage or simulates a loop. Reduced motion stays static. */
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

export default function AgentLoopDemo() {
  const [progress, setProgress] = React.useState(3)
  const living = useLivingDemo(() =>
    setProgress((current) => (current + 1) % (BASE_STAGES.length + 1)),
  )
  const stages = BASE_STAGES.map((stage, index) => ({
    ...stage,
    status: index < progress ? ("done" as const) : index === progress ? ("running" as const) : ("pending" as const),
  }))

  return (
    <div {...living} className="w-full max-w-2xl">
      <AgentLoop
        title="Agent feedback loop"
        subtitle="Build, verify & harden pipeline"
        stages={stages}
        loops={[
          { from: "qa", to: "build", count: 2, reason: "checks failed" },
          { from: "review", to: "build", count: 1, reason: "edge case" },
        ]}
        artifacts={["retry.ts", "retry.test.ts", "audit-trace.json"]}
      />
    </div>
  )
}
