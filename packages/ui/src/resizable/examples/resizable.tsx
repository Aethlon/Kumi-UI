import * as React from "react"

import { Resizable } from "@kumi/ui/resizable"

const SWEEP = [42, 58, 30]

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

export default function ResizableDemo() {
  const loop = useLivingLoop(SWEEP.length)
  const [manualSplit, setManualSplit] = React.useState<number | null>(null)
  const split = manualSplit ?? SWEEP[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      className="flex w-full flex-col gap-3"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
    >
      <Resizable
        split={split}
        onSplitChange={(next) => {
          loop.handOver()
          setManualSplit(next)
        }}
        left={
          <p className="text-xs leading-relaxed text-muted-foreground">
            Trace tree and file diff index. Drag the divider or press Left / Right
            arrows.
          </p>
        }
        right={
          <p className="text-xs leading-relaxed text-muted-foreground">
            Inspector payload view. Double-click or press Enter on the divider to
            collapse pane A.
          </p>
        }
      />
      <p className="font-dotmatrix text-xs text-muted-foreground">
        SPLIT {split}% / {loop.held ? "MANUAL" : "AUTO"}
      </p>
    </div>
  )
}
