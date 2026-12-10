import * as React from "react"

import { SkeletonText } from "@kumi/ui/skeleton-text"

const LINE_STEPS = [4, 2, 5] as const

/* Living example helpers: a calm deterministic loop that pauses on hover or
   focus, hands over permanently on interaction, and never runs when the user
   prefers reduced motion. */
function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReduced(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return reduced
}

function useLivingLoop(steps: number, intervalMs = 2600) {
  const reduced = usePrefersReducedMotion()
  const [step, setStep] = React.useState(0)
  const [held, setHeld] = React.useState(false)
  const [paused, setPaused] = React.useState(false)

  React.useEffect(() => {
    if (reduced || held || paused) return
    const id = window.setInterval(
      () => setStep((value) => (value + 1) % steps),
      intervalMs,
    )
    return () => window.clearInterval(id)
  }, [reduced, held, paused, steps, intervalMs])

  return {
    step: reduced ? 0 : step,
    reduced,
    held,
    handOver: () => setHeld(true),
    pause: () => setPaused(true),
    resume: () => setPaused(false),
    status: held ? "handed-over" : reduced ? "reduced" : paused ? "paused" : "playing",
  }
}

export default function SkeletonTextDemo() {
  const loop = useLivingLoop(LINE_STEPS.length)
  const lines = LINE_STEPS[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      data-lines={lines}
      className="grid w-full max-w-md gap-3"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      <p className="text-sm font-normal text-muted-foreground">Loading the run summary…</p>
      <SkeletonText key={lines} lines={lines} className="s02-list-in" />
      <p aria-hidden className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
        {lines} lines queued
      </p>
    </div>
  )
}
