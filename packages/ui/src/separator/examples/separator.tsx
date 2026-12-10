import * as React from "react"

import { Separator } from "@kumi/ui/separator"
import { useDemoValues } from "@kumi/ui/playground"

type SeparatorValues = { orientation: "horizontal" | "vertical" }

const READINGS = ["62", "78", "45"] as const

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

export default function SeparatorDemo() {
  const v = useDemoValues<SeparatorValues>("separator")
  const loop = useLivingLoop(READINGS.length)
  const reading = READINGS[loop.step]

  return (
    <div
      data-autoplay={loop.status}
      data-reading={reading}
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      {v.orientation === "vertical" ? (
        <div className="flex h-16 items-center gap-4">
          <span className="font-dotmatrix text-xs text-muted-foreground">THROTTLE</span>
          <Separator orientation="vertical" />
          <span
            key={reading}
            className="s02-overlay-in font-dotmatrix text-xs text-muted-foreground tabular-nums"
          >
            {reading}%
          </span>
        </div>
      ) : (
        <div className="grid w-80 max-w-sm gap-4">
          <div className="grid gap-2">
            <p className="text-sm font-normal text-foreground">Relay 0420</p>
            <p className="text-sm font-normal text-muted-foreground">
              Primary uplink channel
            </p>
          </div>
          <Separator orientation="horizontal" />
          <div className="flex items-center justify-between gap-3">
            <span className="font-dotmatrix text-xs text-muted-foreground">
              STATE / ACTIVE
            </span>
            <span
              key={reading}
              className="s02-overlay-in font-dotmatrix text-xs text-muted-foreground tabular-nums"
            >
              {reading}%
            </span>
          </div>
        </div>
      )}
    </div>
  )
}
