import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Presence } from "@kumi/ui/presence"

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

export default function PresenceExample() {
  const loop = useLivingLoop(2)
  const [manual, setManual] = React.useState<boolean | null>(null)
  const [log, setLog] = React.useState("Entered")
  const present = manual ?? loop.step === 0

  function toggle() {
    loop.handOver()
    setManual((value) => !(value ?? loop.step === 0))
  }

  return (
    <div
      data-autoplay={loop.status}
      className="grid w-full max-w-xl gap-4 p-4"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-dotmatrix text-xs text-muted-foreground uppercase">
          Presence / {present ? "in" : "out"}
        </span>
        <Button type="button" size="sm" variant="outline" aria-pressed={present} onClick={toggle}>
          {present ? "Unmount panel" : "Mount panel"}
        </Button>
      </div>
      <div className="min-h-28 rounded-lg border border-dashed border-border/35 bg-muted/30 p-3">
        <Presence
          present={present}
          effect="slide"
          duration={240}
          onEnterComplete={() => setLog("Entered")}
          onExitComplete={() => setLog("Exited")}
        >
          <div className="grid gap-1 rounded-lg border border-border/35 bg-card p-4">
            <p className="text-sm font-normal text-foreground">Presence panel</p>
            <p className="text-sm font-normal text-muted-foreground">
              Exit animates out before unmount - no abrupt disappearance.
            </p>
          </div>
        </Presence>
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        {log.toUpperCase()}
      </p>
    </div>
  )
}
