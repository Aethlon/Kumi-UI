import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentStateMachine, type AgentStateNode, type AgentStateTransition } from "@kumi/ui/agent-state-machine"

const NODES: AgentStateNode[] = [
  { id: "queued", label: "Queued" },
  { id: "researching", label: "Researching" },
  { id: "planning", label: "Planning" },
  { id: "implementing", label: "Implementing" },
  { id: "awaiting-approval", label: "Awaiting approval" },
  { id: "reviewing", label: "Reviewing" },
  { id: "done", label: "Done" },
]

const TRANSITIONS: AgentStateTransition[] = [
  { from: "queued", to: "researching", count: 1 },
  { from: "researching", to: "planning", count: 1 },
  { from: "planning", to: "implementing", count: 1 },
  { from: "implementing", to: "awaiting-approval", count: 3 },
  { from: "implementing", to: "implementing", count: 4 },
  { from: "implementing", to: "researching", count: 2 },
  { from: "awaiting-approval", to: "reviewing", count: 2 },
  { from: "reviewing", to: "implementing", count: 1 },
  { from: "reviewing", to: "done", count: 1 },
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

export default function AgentStateMachineDemo() {
  const { step, handOver, holdProps } = useLivingLoop(NODES.length)
  const nodes = NODES.map((node, index) => ({
    ...node,
    state: index < step ? ("done" as const) : index === step ? ("current" as const) : ("pending" as const),
  }))

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentStateMachine
        title="Run #A013F — states"
        nodes={nodes}
        transitions={TRANSITIONS}
      />
    </div>
  )
}
