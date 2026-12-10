import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentTimeSplit } from "@kumi/ui/agent-time-split"

const BASE = [
  { id: "work", label: "Working", intensity: 1, tone: "sky" },
  { id: "tools", label: "Tool calls", intensity: 0.72, tone: "violet" },
  { id: "wait", label: "Waiting on you", intensity: 0.45, tone: "amber" },
  { id: "idle", label: "Idle", intensity: 0.22, tone: "muted" },
] as const

/* Three deterministic allocations; the largest bucket changes each scene. */
const SCENES = [
  [48, 32, 19, 9],
  [24, 51, 12, 11],
  [63, 14, 28, 5],
]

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

export default function AgentTimeSplitDemo() {
  const { step, handOver, holdProps } = useLivingLoop(SCENES.length)
  const scene = SCENES[step] ?? SCENES[0]!
  const buckets = BASE.map((bucket, index) => ({ ...bucket, seconds: scene[index] ?? 0 }))

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentTimeSplit buckets={buckets} />
    </div>
  )
}
