import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunDetail } from "@kumi/ui/run-detail"
import type { RunDetailRun } from "@kumi/ui/run-detail"

const BASE_RUN: RunDetailRun = {
  id: "#4821",
  title: "Theme toggles wiring",
  status: "running",
  summary: "Wiring the theme toggles into settings and verifying the toggles persist.",
  progress: 62,
  startedAt: "08:42",
  duration: "03:12",
  steps: "3 / 5",
  tokens: 18420,
  cost: "$0.42",
  model: "Sentinel-2",
  environment: "staging",
}

const LIVING_RUNS: RunDetailRun[] = [
  BASE_RUN,
  {
    ...BASE_RUN,
    status: "done",
    progress: 100,
    steps: "5 / 5",
    summary: "Toggles wired, persisted and verified across both themes.",
  },
  {
    ...BASE_RUN,
    status: "failed",
    progress: 74,
    error: "Step 4 timed out after 120s",
  },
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

export default function RunDetailExample() {
  const living = useLivingLoop(LIVING_RUNS.length)
  const [manualRun, setManualRun] = React.useState<RunDetailRun | null>(null)
  const run = manualRun ?? LIVING_RUNS[living.frame]

  function advance() {
    living.takeOver()
    const progress = Math.min(100, (run.progress ?? 0) + 19)
    setManualRun({
      ...run,
      progress,
      status: progress >= 100 ? "done" : "running",
      steps: progress >= 100 ? "5 / 5" : run.steps,
    })
  }

  function fail() {
    living.takeOver()
    setManualRun({ ...run, status: "failed", error: "Step 4 timed out after 120s" })
  }

  return (
    <div {...living.wrapperProps} className="flex w-full max-w-md flex-col gap-3">
      <RunDetail run={run} />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={run.status !== "running"}
          onClick={advance}
          className="min-h-11 sm:min-h-7"
        >
          Advance progress
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={run.status !== "running"}
          onClick={fail}
          className="min-h-11 sm:min-h-7"
        >
          Simulate failure
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {run.status}
        </p>
      </div>
    </div>
  )
}
