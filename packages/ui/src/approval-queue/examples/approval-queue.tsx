import * as React from "react"

import { ApprovalQueue } from "@kumi/ui/approval-queue"

const ITEMS = [
  { id: "1", title: "Edit src/settings.tsx", detail: "24 lines changed", risk: "medium" as const },
  { id: "2", title: "Deploy RELAY-0420", detail: "Production restart", risk: "high" as const },
  { id: "3", title: "Purge old telemetry", detail: "Older than 90 days", risk: "low" as const },
]
const INTERVAL = 2600

/* Living example: the pending item rotates through the queue, so the presence
   morph is visible without deciding anything. Hover/focus pauses, deciding
   hands over for good, reduced motion pins the first order. */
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

export default function ApprovalQueueDemo() {
  const { phase, rootProps } = useLivingCycle(ITEMS.length)
  const rotated = [...ITEMS.slice(phase), ...ITEMS.slice(0, phase)]

  return (
    <div className="w-full" {...rootProps}>
      <ApprovalQueue items={rotated} />
    </div>
  )
}
