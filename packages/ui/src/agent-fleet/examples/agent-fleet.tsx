import * as React from "react"

import { AgentFleet, type AgentFleetAgent } from "@kumi/ui/agent-fleet"

const AGENTS: AgentFleetAgent[] = [
  {
    name: "Orchestrator",
    model: "Opus 4.5",
    role: "Plans and delegates",
    status: "running",
    subagents: 4,
    cost: "$0.42",
    duration: "06:18",
    steps: [
      { label: "Researcher", detail: "DONE", status: "complete" },
      { label: "Coder", detail: "STEP 3/5", status: "running" },
      { label: "Reviewer", detail: "QUEUED", status: "idle" },
    ],
  },
  {
    name: "Researcher",
    model: "Sonnet 4.5",
    role: "Traces and runbooks",
    status: "complete",
    subagents: 2,
    cost: "$0.18",
    duration: "02:41",
    steps: [
      { label: "Trace reader", detail: "1,284 CHUNKS", status: "complete" },
      { label: "Runbook summariser", detail: "RELAY-0420", status: "complete" },
    ],
  },
  {
    name: "Coder",
    model: "GPT-5",
    role: "Writes the patch",
    status: "running",
    subagents: 3,
    cost: "$0.31",
    duration: "03:52",
    steps: [
      { label: "Editor", detail: "checkout/retry.ts", status: "running" },
      { label: "Test runner", detail: "QUEUED", status: "idle" },
    ],
  },
  {
    name: "Reviewer",
    model: "Gemini 2.5",
    role: "Checks the diff",
    status: "idle",
    cost: "$0.00",
    duration: "00:00",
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

/* Selecting a tile widens it and reveals its tree summary; selecting it again
   collapses the rail back. The example autoplays the live status rotation. */
export default function AgentFleetDemo() {
  const { tick, reduced, holdProps } = useCalmLoop(AGENTS.length)
  const [selected, setSelected] = React.useState("Orchestrator")
  const live = reduced ? 0 : tick % AGENTS.length
  const agents = AGENTS.map((agent, index) => ({
    ...agent,
    status:
      index === live ? ("running" as const) : index === (live + 1) % AGENTS.length ? ("paused" as const) : ("complete" as const),
  }))

  return (
    <div className="flex w-full flex-col gap-3" {...holdProps}>
      <AgentFleet
        title="Run #A013F · RELAY-0420"
        agents={agents}
        onSelect={(agent) => setSelected(agent?.name ?? "none")}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase"
      >
        Expanded · {selected}
      </p>
    </div>
  )
}
