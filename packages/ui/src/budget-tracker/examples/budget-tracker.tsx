import * as React from "react"

import { Button } from "@kumi/ui/button"
import { BudgetTracker } from "@kumi/ui/budget-tracker"

const SPENDS = [640, 820, 1040]
const INTERVAL = 2600

/* Living example: spend climbs through the warning and over-budget tones. Hover
   or focus pauses, any button press hands over for good, reduced motion pins
   the first frame. */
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

export default function BudgetTrackerExample() {
  const { phase, rootProps } = useLivingCycle(SPENDS.length)
  const [manual, setManual] = React.useState<number | null>(null)
  const spent = manual ?? SPENDS[phase]

  return (
    <div className="grid w-full max-w-md gap-3" {...rootProps}>
      <BudgetTracker
        label="Agent spend - June"
        periodLabel="Team agents - monthly cap"
        spent={spent}
        limit={1000}
        elapsedPercent={62}
      />
      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setManual(Math.max(0, spent - 50))}
        >
          Remove $50
        </Button>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setManual(Math.min(1200, spent + 50))}
        >
          Add $50 spend
        </Button>
      </div>
    </div>
  )
}
