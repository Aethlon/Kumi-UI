import * as React from "react"

import { Portal } from "@kumi/ui/portal"
import { Button } from "@kumi/ui/button"
import { cn } from "@kumi/utils"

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

export default function PortalExample() {
  const loop = useLivingLoop(2)
  const [manualHost, setManualHost] = React.useState<boolean | null>(null)
  const [clicks, setClicks] = React.useState(0)
  const inHost = manualHost ?? loop.step === 1

  function move() {
    loop.handOver()
    setManualHost((value) => !(value ?? loop.step === 1))
  }

  return (
    <div
      data-autoplay={loop.status}
      data-host={inHost ? "demo" : "body"}
      className="grid w-full gap-4 p-4"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
    >
      <div
        id="portal-demo-host"
        className="grid min-h-24 place-items-center rounded-lg border border-dashed border-border/35 bg-muted/30 p-4 text-sm font-normal text-muted-foreground"
      >
        Demo host - portalled content lands here when the loop routes to it
      </div>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        PORTAL HOST: {inHost ? "DEMO HOST" : "BODY"} / CLICKS INSIDE: {clicks}
      </p>
      <Portal
        key={inHost ? "demo-host" : "body-host"}
        target={inHost ? "#portal-demo-host" : undefined}
      >
        <div
          className={cn(
            "s02-pop-in grid gap-3 rounded-2xl border border-border/35 bg-card p-4 text-foreground shadow-[var(--shadow-modal)]",
            inHost
              ? "w-full"
              : "fixed right-4 bottom-4 z-50 w-[min(20rem,calc(100vw-2rem))]",
          )}
          onPointerEnter={loop.pause}
          onPointerLeave={loop.resume}
        >
          <div className="flex items-start justify-between gap-2">
            <p className="text-sm font-normal">Rendered through a portal</p>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
              {inHost ? "in host" : "in body"}
            </span>
          </div>
          <p className="text-sm font-normal text-muted-foreground">
            DOM location is independent of this React tree - ideal for toasts and dialogs.
          </p>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              loop.handOver()
              setClicks((value) => value + 1)
            }}
          >
            Click inside portal ({clicks})
          </Button>
          <Button size="sm" variant="ghost" onClick={move}>
            Move portal
          </Button>
        </div>
      </Portal>
    </div>
  )
}
