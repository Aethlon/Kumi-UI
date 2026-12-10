import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunCompare, type RunCompareSide } from "@kumi/ui/run-compare"

const BASELINE: RunCompareSide = {
  id: "RUN-0417",
  label: "Baseline",
  steps: 14,
  tokens: 61300,
  cost: 0.61,
  durationSeconds: 128,
}

const CANDIDATES: RunCompareSide[] = [
  { id: "RUN-0420", label: "Candidate A", steps: 12, tokens: 48210, cost: 0.48, durationSeconds: 108 },
  { id: "RUN-0421", label: "Candidate B", steps: 15, tokens: 55900, cost: 0.55, durationSeconds: 121 },
]

/* Living demo: a calm autoplay of the primary state change. Pauses on
   hover/focus, hands over permanently on first interaction, and renders a
   static representative state under reduced motion. Deterministic; the
   timer is cleaned up on unmount. */
function useLivingLoop(
  count: number,
  options: { initial?: number; intervalMs?: number; pauseOnFocus?: boolean } = {},
) {
  const { initial = 0, intervalMs = 2600, pauseOnFocus = true } = options
  const [frame, setFrame] = React.useState(initial)
  const [held, setHeld] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const reducedMotion = React.useMemo(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    [],
  )
  React.useEffect(() => {
    if (reducedMotion || held || handedOver || count <= 1) return
    const timer = window.setInterval(() => setFrame((value) => value + 1), intervalMs)
    return () => window.clearInterval(timer)
  }, [reducedMotion, held, handedOver, count, intervalMs])
  return {
    frame: reducedMotion ? initial : frame % count,
    live: !reducedMotion && !handedOver,
    held,
    takeOver: () => setHandedOver(true),
    wrapperProps: {
      onMouseEnter: () => setHeld(true),
      onMouseLeave: () => setHeld(false),
      ...(pauseOnFocus
        ? { onFocus: () => setHeld(true), onBlur: () => setHeld(false) }
        : {}),
      onPointerDown: () => setHandedOver(true),
      onKeyDown: () => setHandedOver(true),
    },
  }
}

export default function RunCompareDemo() {
  const living = useLivingLoop(CANDIDATES.length)
  const [picked, setPicked] = React.useState<number | null>(null)
  const index = picked ?? living.frame
  const candidate = CANDIDATES[index]

  return (
    <div {...living.wrapperProps} className="flex w-full min-w-0 flex-col gap-3">
      <RunCompare left={BASELINE} right={candidate} subtitle="Same prompt, two runs" />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            living.takeOver()
            setPicked((value) => ((value ?? index) + 1) % CANDIDATES.length)
          }}
        >
          Swap candidate
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          RIGHT / {candidate.id}
        </p>
      </div>
    </div>
  )
}
