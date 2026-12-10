import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentTiming, type AgentTimingLane } from "@kumi/ui/agent-timing"

const BASE_LANES: AgentTimingLane[] = [
  {
    id: "orch",
    agent: "Orchestrator",
    segments: [
      { at: 0, state: "think" },
      { at: 20, state: "tool" },
      { at: 40, state: "idle" },
      { at: 90, state: "think" },
      { at: 112, state: "idle" },
    ],
  },
  {
    id: "patch",
    agent: "Patcher",
    segments: [
      { at: 0, state: "idle" },
      { at: 40, state: "think" },
      { at: 58, state: "tool" },
      { at: 90, state: "idle" },
    ],
  },
]

const HANDOFFS = [
  { at: 40, from: "orch", to: "patch" },
  { at: 90, from: "patch", to: "orch" },
]

/* Deterministic phase shifts move the signal edges; scene 0 is the baseline. */
const SHIFTS = [0, 26, 52]

function useLivingLoop(length: number, intervalMs = 2600) {
  const reduceMotion = useReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)

  React.useEffect(() => {
    if (engaged || held || reduceMotion || length <= 1) return
    const id = window.setInterval(() => setStep((current) => (current + 1) % length), intervalMs)
    return () => window.clearInterval(id)
  }, [engaged, held, reduceMotion, length, intervalMs])

  return {
    step,
    handOver: () => setEngaged(true),
    holdProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocus: () => setHeld(true),
      onBlur: () => setHeld(false),
    },
  }
}

export default function AgentTimingDemo() {
  const { step, handOver, holdProps } = useLivingLoop(SHIFTS.length)
  const shift = SHIFTS[step] ?? 0
  const lanes = BASE_LANES.map((lane) => ({
    ...lane,
    segments: lane.segments.map((segment) => ({
      ...segment,
      at: Math.min(120, segment.at + shift),
    })),
  }))

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentTiming
        title="Multi-agent signal timing"
        subtitle="Hover, or focus and use arrow keys, to scrub"
        totalDuration={120}
        lanes={lanes}
        handoffs={HANDOFFS}
      />
    </div>
  )
}
