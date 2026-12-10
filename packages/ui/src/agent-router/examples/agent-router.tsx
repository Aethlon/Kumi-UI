import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentRouter } from "@kumi/ui/agent-router"

/* Threshold scenes toggle the fallback banner and pill on the low-confidence
   route. Deterministic, hover/focus-paused, handed over on first interaction. */
const THRESHOLDS = [0.8, 0.3, 0.55]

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

export default function AgentRouterDemo() {
  const { step, handOver, holdProps } = useLivingLoop(THRESHOLDS.length)
  const threshold = THRESHOLDS[step] ?? THRESHOLDS[0]

  return (
    <div
      {...holdProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
      className="flex w-full max-w-2xl flex-col gap-4"
    >
      <AgentRouter
        request="Investigate the RELAY-0420 latency spike and patch the retry storm in checkout."
        agents={[
          { name: "Orchestrator", role: "Plans and delegates", confidence: 0.42 },
          { name: "Researcher", role: "Reads traces and the runbook", confidence: 0.88, chosen: true },
          { name: "Coder", role: "Writes the patch", confidence: 0.76 },
          { name: "Reviewer", role: "Checks the diff", confidence: 0.35 },
        ]}
        fallbackThreshold={threshold}
      />
      <AgentRouter
        title="Low-confidence route"
        request="Refund the duplicate charge on invoice INV-88 from run #A013F?"
        agents={[
          { name: "Researcher", role: "Reads traces and the runbook", confidence: 0.38 },
          { name: "Coder", role: "Writes the patch", confidence: 0.29 },
          { name: "Reviewer", role: "Checks the diff", confidence: 0.31 },
        ]}
        fallbackThreshold={threshold}
      />
    </div>
  )
}
