import * as React from "react"

import { ReasoningTrace } from "@kumi/ui/reasoning-trace"
import type { ReasoningTraceStep } from "@kumi/ui/reasoning-trace"

const STEPS: ReasoningTraceStep[] = [
  {
    id: "s1",
    label: "Parse the question and pin constraints",
    detail: "Scoped to semantic tokens; excluded archived examples from the search index.",
    elapsedMs: 240,
    status: "done",
  },
  {
    id: "s2",
    label: "Retrieve candidate chunks",
    detail: "Embedded query, pulled 24 chunks, reranked to 8 above threshold.",
    elapsedMs: 412,
    status: "done",
  },
  {
    id: "s3",
    label: "Cross-check claims against sources",
    detail: "Two claims verified against the token guide; one statement needs a second source.",
    elapsedMs: 1280,
    status: "active",
  },
  {
    id: "s4",
    label: "Draft the grounded answer",
    elapsedMs: 0,
    status: "pending",
  },
]

/* Living example: a calm deterministic loop of the primary state change.
   Pauses on hover/focus, hands over permanently on interaction, and never
   runs under prefers-reduced-motion (the static phase renders instead). */
function useLivingLoop(tick: (() => void) | null, intervalMs = 2600) {
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(query.matches)
    update()
    query.addEventListener("change", update)
    return () => query.removeEventListener("change", update)
  }, [])

  React.useEffect(() => {
    if (!tick || held || handedOver || reducedMotion) return
    const id = window.setInterval(tick, intervalMs)
    return () => window.clearInterval(id)
  }, [tick, held, handedOver, reducedMotion, intervalMs])

  return {
    loopProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      onFocusCapture: () => setHeld(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false)
      },
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function ReasoningTraceDemo() {
  const [last, setLast] = React.useState("none")
  const [tickCount, setTickCount] = React.useState(0)

  const tick = React.useCallback(() => setTickCount((current) => current + 1), [])
  const { loopProps } = useLivingLoop(tick)

  const activeIndex = (tickCount + 2) % STEPS.length
  const steps: ReasoningTraceStep[] = STEPS.map((step, index) => ({
    ...step,
    status: index < activeIndex ? "done" : index === activeIndex ? "active" : "pending",
    elapsedMs:
      index === activeIndex ? 560 + ((tickCount * 160) % 640) : step.elapsedMs,
  }))

  return (
    <div className="grid w-full max-w-md gap-3" {...loopProps}>
      <ReasoningTrace steps={steps} onStepSelect={(step) => setLast(step.id)} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST STEP / {last.toUpperCase()}
      </p>
    </div>
  )
}
