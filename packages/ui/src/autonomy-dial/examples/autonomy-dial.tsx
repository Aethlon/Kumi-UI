import * as React from "react"

import { AutonomyDial } from "@kumi/ui/autonomy-dial"

const VALUES = ["balanced", "hands-off", "careful"] as const
const INTERVAL = 2600

/* Living example: the autonomy stop cycles. Hover/focus pauses, choosing a
   stop hands over for good, reduced motion pins the first frame. */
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

export default function AutonomyDialDemo() {
  const { phase, rootProps } = useLivingCycle(VALUES.length)
  const [manual, setManual] = React.useState<string | null>(null)
  const value = manual ?? VALUES[phase]

  return (
    <div className="flex w-full max-w-2xl flex-col gap-4" {...rootProps}>
      <AutonomyDial value={value} onValueChange={(next) => setManual(next)} />
      <AutonomyDial defaultValue="hands-off" />
    </div>
  )
}
