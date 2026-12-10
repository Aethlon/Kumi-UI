import * as React from "react"

import { ApprovalChain } from "@kumi/ui/approval-chain"
import type { Approver } from "@kumi/ui/approval-chain"

const INITIAL: Approver[] = [
  { id: "maya", name: "Maya Chen", role: "Tech lead", state: "approved", time: "09:14" },
  { id: "jonas", name: "Jonas Park", role: "Security", state: "waiting" },
  { id: "priya", name: "Priya Nair", role: "Release manager", state: "pending" },
]
const INTERVAL = 2600

function advanceOnce(list: Approver[]): Approver[] {
  const at = list.findIndex((approver) => approver.state === "waiting")
  if (at === -1) return list
  return list.map((approver, index) =>
    index === at
      ? { ...approver, state: "approved" as const, time: "now" }
      : index === at + 1
        ? { ...approver, state: "waiting" as const }
        : approver,
  )
}

const PHASES: Approver[][] = [
  INITIAL,
  advanceOnce(INITIAL),
  advanceOnce(advanceOnce(INITIAL)),
  INITIAL,
]

/* Living example: signatures arrive one by one, then the chain restarts.
   Hover/focus pauses, approving or denying hands over for good, reduced motion
   renders the first frame. */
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

  return { phase, held, rootProps }
}

export default function ApprovalChainDemo() {
  const { phase, rootProps } = useLivingCycle(PHASES.length)
  const [manual, setManual] = React.useState<Approver[] | null>(null)
  const approvers = manual ?? PHASES[phase]
  const current = approvers.find((approver) => approver.state === "waiting")
  const log = current ? `Waiting on ${current.name}.` : "Chain complete - all approvers signed off."

  function decide(id: string, state: "approved" | "denied") {
    const at = approvers.findIndex((approver) => approver.id === id)
    setManual(
      approvers.map((approver, index) =>
        index === at
          ? { ...approver, state, time: "now" }
          : index === at + 1 && state === "approved"
            ? { ...approver, state: "waiting" as const }
            : approver,
      ),
    )
  }

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...rootProps}>
      <ApprovalChain
        approvers={approvers}
        subtitle="Deploy RELAY-0420 - three signatures required"
        onApprove={(id) => decide(id, "approved")}
        onDeny={(id) => decide(id, "denied")}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        {log}
      </p>
    </div>
  )
}
