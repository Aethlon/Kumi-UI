import * as React from "react"

import { ProgressTracker } from "@kumi/ui/progress-tracker"

const STEPS = [
  { id: "1", label: "Connect repository", detail: "Aethlon/components linked" },
  { id: "2", label: "Index design tokens", detail: "42 variables verified" },
  { id: "3", label: "Enable sandbox runner", detail: "Configure isolated container" },
  { id: "4", label: "Invite reviewers", detail: "Set required approval count" },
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
    reducedMotion,
    handedOver,
    held,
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

export default function ProgressTrackerDemo() {
  const { reducedMotion, handedOver, held, loopProps } = useLivingLoop(null)

  return (
    <div className="flex w-full max-w-md flex-col gap-2" {...loopProps}>
      <ProgressTracker
        steps={STEPS}
        autoPlay={!reducedMotion && !held && !handedOver}
      />
    </div>
  )
}
