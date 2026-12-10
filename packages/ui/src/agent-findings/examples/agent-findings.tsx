import * as React from "react"

import { AgentFindings, type AgentFinding, type SwarmAgentProgress } from "@kumi/ui/agent-findings"

const AGENTS: SwarmAgentProgress[] = [
  { agent: "Researcher", progress: 1, status: "complete" },
  { agent: "Coder", progress: 0.64, status: "running" },
  { agent: "Reviewer", progress: 0.12, status: "running" },
  { agent: "Orchestrator", progress: 0.85, status: "running" },
]

const FINDINGS: AgentFinding[] = [
  {
    id: "f1",
    agent: "Researcher",
    severity: "crit",
    text: "Retry loop in checkout/retry.ts has no backoff cap — this is the RELAY-0420 storm.",
    time: "08:41:52",
  },
  {
    id: "f2",
    agent: "Coder",
    severity: "warn",
    text: "Patch caps backoff at 2s with jitter; legacy retry path still reachable from flags.",
    time: "08:44:17",
  },
  {
    id: "f3",
    agent: "Reviewer",
    severity: "info",
    text: "Rollback note missing from the runbook — needed before ship.",
    time: "08:45:03",
  },
  {
    id: "f4",
    agent: "Orchestrator",
    severity: "info",
    text: "Run #A013F checkpoint saved — 3 of 4 agents reporting.",
    time: "08:45:20",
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

export default function AgentFindingsDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(FINDINGS.length)
  const findings = reduced ? FINDINGS : FINDINGS.slice(0, 1 + (tick % FINDINGS.length))

  return (
    <div {...holdProps}>
      <AgentFindings title="Run #A013F · RELAY-0420" agents={AGENTS} findings={findings} />
    </div>
  )
}
