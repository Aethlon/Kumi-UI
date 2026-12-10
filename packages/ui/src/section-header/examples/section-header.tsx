import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SectionHeader } from "@kumi/ui/section-header"
import { cn } from "@kumi/utils"

const PHASES = [
  { id: "running", label: "Running", runs: "42", dot: "bg-rx-sky" },
  { id: "done", label: "Done", runs: "43", dot: "bg-rx-emerald" },
  { id: "needs-you", label: "Needs you", runs: "44", dot: "bg-rx-amber" },
] as const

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

export default function SectionHeaderExample() {
  const loop = useLivingLoop(PHASES.length)
  const phase = PHASES[loop.step]

  return (
    <section
      aria-label="Recent runs preview"
      data-autoplay={loop.status}
      className="grid w-full gap-3 p-1"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
      onPointerDown={() => loop.handOver()}
      onKeyDown={() => loop.handOver()}
    >
      <SectionHeader
        surface="card"
        eyebrow="Activity"
        title="Recent runs"
        description="Runs started in the last seven days."
        meta={
          <span key={phase.id} className="s02-overlay-in inline-block">
            {phase.runs} RUNS - UPDATED 08:42
          </span>
        }
        actions={
          <Button variant="outline" size="sm">
            View all
          </Button>
        }
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            data-slot="section-header-status"
            data-phase={phase.id}
            className="inline-flex items-center gap-1.5 rounded-full border border-border/35 bg-muted/50 px-2 py-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground uppercase"
          >
            <span
              aria-hidden
              className={cn(
                "size-1.5 rounded-full",
                phase.dot,
                phase.id === "running" && "s02-breathe",
              )}
            />
            {phase.label}
          </span>
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
            live filter
          </span>
        </div>
      </SectionHeader>
      <p className="font-dotmatrix text-xs text-muted-foreground">
        STATE: {phase.label.toUpperCase()} / {phase.runs} RUNS
      </p>
    </section>
  )
}
