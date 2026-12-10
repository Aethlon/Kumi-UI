import * as React from "react"

import { AgentHandoff, type AgentHandoffStep } from "@kumi/ui/agent-handoff"

const HANDOFFS: AgentHandoffStep[] = [
  {
    from: "Planner",
    to: "Researcher",
    summary: "Passed checkout latency spike reproducer and target logs.",
    tokens: "4.2K TOK",
    kept: ["trace-id:#A013F", "retry.ts:L42", "slo-budget"],
    dropped: ["raw-env-dump", "idle-threads"],
  },
  {
    from: "Researcher",
    to: "Patcher",
    summary: "Sent confirmed backoff bug & regression test spec.",
    tokens: "2.8K TOK",
    kept: ["root-cause", "backoff-cap:5s", "unit-spec"],
    dropped: ["eu-west-archive"],
  },
]

/* Calm autoplay: advance the primary state every 2.6s, pause on hover/focus,
   hand over permanently on interaction, and stay static under reduced motion. */
function useCalmLoop(steps: number, intervalMs = 2600) {
  const [tick, setTick] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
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
    if (held || paused || reduced || steps < 2) return
    const timer = window.setInterval(() => setTick((value) => (value + 1) % steps), intervalMs)
    return () => window.clearInterval(timer)
  }, [held, paused, reduced, steps, intervalMs])

  return {
    tick,
    reduced,
    holdProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setHeld(true),
      onKeyDownCapture: () => setHeld(true),
    },
  }
}

export default function AgentHandoffDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(HANDOFFS.length)
  const offset = reduced ? 0 : tick % HANDOFFS.length
  const handoffs = [...HANDOFFS.slice(offset), ...HANDOFFS.slice(0, offset)]

  return (
    <div {...holdProps}>
      <AgentHandoff handoffs={handoffs} />
    </div>
  )
}
