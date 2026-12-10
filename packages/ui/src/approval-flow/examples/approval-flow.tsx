import * as React from "react"

import { ApprovalFlow } from "@kumi/ui/approval-flow"
import type { ApprovalFlowStep } from "@kumi/ui/approval-flow"

const INITIAL: ApprovalFlowStep[] = [
  { id: "requested", label: "Requested", description: "Atlas asked to deploy RELAY-0420.", state: "done", time: "09:12" },
  { id: "risk", label: "Risk check", description: "Automated checks passed with no findings.", state: "done", time: "09:13" },
  { id: "review", label: "Human review", description: "Waiting on the on-call reviewer.", state: "current" },
  { id: "approved", label: "Approved", description: "Decision recorded with the requester.", state: "upcoming" },
  { id: "executing", label: "Executing", description: "Deploy runs once approved.", state: "upcoming" },
]
const INTERVAL = 2600

function advanceOnce(list: ApprovalFlowStep[]): ApprovalFlowStep[] {
  const at = list.findIndex((step) => step.state === "current")
  if (at === -1) return list
  return list.map((step, index) =>
    index === at
      ? { ...step, state: "done" as const, time: "now" }
      : index === at + 1
        ? { ...step, state: "current" as const }
        : step,
  )
}

const PHASES: ApprovalFlowStep[][] = [
  INITIAL,
  advanceOnce(INITIAL),
  advanceOnce(advanceOnce(INITIAL)),
  advanceOnce(advanceOnce(advanceOnce(INITIAL))),
  INITIAL,
]

/* Living example: the current step advances, then the flow restarts. Hover
   or focus pauses, pressing advance hands over, reduced motion shows one frame. */
function useLivingCycle(length: number, interval = INTERVAL) {
  const [phase, setPhase] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [held, setHeld] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || held || reduced) return undefined
    const id = window.setInterval(() => setPhase((value) => (value + 1) % length), interval)
    return () => window.clearInterval(id)
  }, [paused, held, reduced, length, interval])

  const rootProps: React.HTMLAttributes<HTMLDivElement> & Record<`data-${string}`, string | number> = {
    "data-living-example": "",
    "data-phase": phase,
    "data-loop": held ? "held" : reduced ? "reduced" : paused ? "paused" : "playing",
    onPointerEnter: () => setPaused(true),
    onPointerLeave: () => setPaused(false),
    onFocusCapture: () => setPaused(true),
    onBlurCapture: (event) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDown: () => setHeld(true),
    onKeyDown: (event) => {
      if (["Enter", " ", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
        setHeld(true)
      }
    },
  }

  return { phase, rootProps }
}

export default function ApprovalFlowDemo() {
  const { phase, rootProps } = useLivingCycle(PHASES.length)
  const [manual, setManual] = React.useState<ApprovalFlowStep[] | null>(null)
  const steps = manual ?? PHASES[phase]
  const current = steps.find((step) => step.state === "current")
  const log = current ? `${current.label} is the current step.` : "Flow complete - deploy executing."

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...rootProps}>
      <ApprovalFlow
        steps={steps}
        subtitle="Deploy RELAY-0420 to production"
        onAdvance={() => setManual(advanceOnce(steps))}
        advanceLabel="Complete current step"
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
