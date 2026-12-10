import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentSequence, type AgentSequenceMessage } from "@kumi/ui/agent-sequence"

const MESSAGES: AgentSequenceMessage[] = [
  { from: "orchestrator", to: "researcher", label: "dispatch · retrieve relay contracts", type: "call" },
  { from: "researcher", to: "orchestrator", label: "128 chunks · 3 files", type: "reply" },
  { from: "orchestrator", to: "coder", label: "implement heartbeat fix", type: "call" },
  { from: "coder", to: "orchestrator", label: "test suite · 2 failing", type: "retry" },
  { from: "coder", to: "orchestrator", label: "retry · bun test relay", type: "retry" },
  { from: "coder", to: "orchestrator", label: "214 passing", type: "reply" },
  { from: "orchestrator", to: "reviewer", label: "review diff · PR #412", type: "call" },
  { from: "reviewer", to: "orchestrator", label: "approved · 1 nit", type: "reply" },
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

/* Three deterministic exchange lengths; step 0 is the full representative view. */
const VISIBLE_COUNTS = [MESSAGES.length, 4, 6]

export default function AgentSequenceDemo() {
  const { step, handOver, holdProps } = useLivingLoop(VISIBLE_COUNTS.length)
  const visible = MESSAGES.slice(0, VISIBLE_COUNTS[step] ?? MESSAGES.length)

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentSequence
        title="Run #A013F — handoffs"
        participants={[
          { id: "orchestrator", label: "Orchestrator" },
          { id: "researcher", label: "Researcher" },
          { id: "coder", label: "Coder" },
          { id: "reviewer", label: "Reviewer" },
        ]}
        messages={visible}
      />
    </div>
  )
}
