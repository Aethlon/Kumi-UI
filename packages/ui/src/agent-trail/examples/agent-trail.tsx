import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentTrail, type AgentTrailStatus, type AgentTrailStep } from "@kumi/ui/agent-trail"

const BASE_STEPS: AgentTrailStep[] = [
  { label: "Run compiled — playbook PB-09", time: "08:41:32" },
  { label: "Researcher retrieved relay contracts", time: "08:42:05" },
  {
    label: "Coder applying the heartbeat patch",
    substeps: [
      { label: "Read relay.ts", status: "done" },
      { label: "Drafted edit — 3 files", status: "done" },
      { label: "Running bun test", status: "running" },
      { label: "Typecheck", status: "pending" },
    ],
  },
  { label: "Apply patch to main branch" },
  { label: "Reviewer checks the diff" },
  { label: "Run summary posted" },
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

function statusAt(index: number, cursor: number): AgentTrailStatus {
  if (index < cursor) return "done"
  if (index === cursor) return "running"
  if (index === cursor + 1) return "approval"
  return "pending"
}

export default function AgentTrailDemo() {
  const { step, handOver, holdProps } = useLivingLoop(BASE_STEPS.length)
  const cursor = (step + 2) % BASE_STEPS.length
  const steps = BASE_STEPS.map((entry, index) => ({ ...entry, status: statusAt(index, cursor) }))

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentTrail title="Run #A013F" steps={steps} />
    </div>
  )
}
