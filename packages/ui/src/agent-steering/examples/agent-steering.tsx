import * as React from "react"
import { useReducedMotion } from "motion/react"

import { AgentSteering } from "@kumi/ui/agent-steering"

const STATUSES = ["Running", "Waiting on approval", "Paused"]

const NOTES = [
  { id: "n1", text: "Prefer the small patch over a rewrite", state: "queued" as const },
  { id: "n2", text: "Skip the telemetry purge until Priya confirms", state: "queued" as const },
  { id: "n3", text: "Ship behind the beta flag", state: "applied" as const },
]

const PLAN = ["Read relay.ts contract", "Draft heartbeat patch", "Ship behind the beta flag"]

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

export default function AgentSteeringDemo() {
  const { step, handOver, holdProps } = useLivingLoop(STATUSES.length)

  return (
    <div {...holdProps} onPointerDownCapture={handOver} onKeyDownCapture={handOver}>
      <AgentSteering
        status={STATUSES[step] ?? STATUSES[0]}
        notes={NOTES}
        planSteps={PLAN}
      />
    </div>
  )
}
