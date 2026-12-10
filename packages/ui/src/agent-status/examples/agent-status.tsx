import * as React from "react"
import { useReducedMotion } from "motion/react"

import { Button } from "@kumi/ui/button"
import { AgentStatus, type AgentStatusValue } from "@kumi/ui/agent-status"

const CYCLE: AgentStatusValue[] = ["running", "online", "paused", "complete", "error", "idle"]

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

export default function AgentStatusExample() {
  const { step, handOver, holdProps } = useLivingLoop(CYCLE.length)
  const [manual, setManual] = React.useState<number | null>(null)
  const index = manual ?? step
  const status = CYCLE[index % CYCLE.length] ?? "idle"

  return (
    <div
      {...holdProps}
      onPointerDownCapture={handOver}
      onKeyDownCapture={handOver}
      className="flex w-full max-w-md flex-col gap-4"
    >
      <div className="flex flex-wrap items-center gap-3">
        <AgentStatus status={status} display="pill" />
        <AgentStatus status={status} display="inline" />
        <AgentStatus status={status} display="dot" />
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          className="min-h-11 sm:min-h-7"
          onClick={() => setManual((index + 1) % CYCLE.length)}
        >
          Cycle status
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase">
          {status}
        </span>
      </div>
    </div>
  )
}
