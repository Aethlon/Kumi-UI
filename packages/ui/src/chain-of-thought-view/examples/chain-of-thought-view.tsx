import * as React from "react"

import { ChainOfThoughtView } from "@kumi/ui/chain-of-thought-view"
import type { ChainOfThoughtStep } from "@kumi/ui/chain-of-thought-view"

const STEPS: ChainOfThoughtStep[] = [
  {
    id: "t1",
    title: "Frame the token rule",
    thought:
      "The question is about which tokens components may reference. The guide splits layers primitives → semantic → themes, so the answer lives in the semantic layer.",
    durationMs: 640,
    confidence: 88,
  },
  {
    id: "t2",
    title: "Check the interaction edge case",
    thought:
      "Menu and select highlighting uses data-highlighted during keyboard traversal. If a claim said data-active it would contradict the Base UI notes, so I verified there first.",
    durationMs: 1120,
    confidence: 76,
    toolRefs: ["search", "read:base-ui-notes"],
  },
  {
    id: "t3",
    title: "Consider the legacy counterexample",
    thought:
      "An archived card predates the migration and uses a raw class. That is a counterexample to the historical record, not to the current rule — worth flagging rather than hiding.",
    durationMs: 890,
    confidence: 64,
    branched: true,
  },
]

const LOOP_MS = 2600

/* Living demo loop: opens one more thought step per 2.6s, then collapses.
   Hover/focus pauses it, any toggle hands over for good, and reduced motion
   never starts it. */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function ChainOfThoughtViewDemo() {
  const [openIds, setOpenIds] = React.useState<string[]>(["t1"])
  const [last, setLast] = React.useState("none")
  const { handOver, pauseProps } = useLivingLoop(() =>
    setOpenIds((prev) => {
      const next = (prev.length + 1) % (STEPS.length + 1)
      return STEPS.slice(0, next).map((step) => step.id)
    }),
  )

  return (
    <div className="grid w-full max-w-md gap-3" {...pauseProps}>
      <ChainOfThoughtView
        steps={STEPS}
        summary="Grounded on the token guide and Base UI notes"
        openIds={openIds}
        onToggleStep={(step, open) => {
          handOver()
          setOpenIds((prev) =>
            open ? [...new Set([...prev, step.id])] : prev.filter((id) => id !== step.id),
          )
          setLast(`${open ? "opened" : "closed"} ${step.id}`)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        LAST TOGGLE / {last.toUpperCase()}
      </p>
    </div>
  )
}
