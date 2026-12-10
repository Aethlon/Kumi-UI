import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SectionFooter } from "@kumi/ui/section-footer"
import { cn } from "@kumi/utils"

const PHASES = [
  {
    id: "dirty",
    label: "Unsaved",
    note: "You have unsaved changes in this section.",
    meta: "RUNS API - UPDATED 08:42",
    dot: "bg-rx-amber",
  },
  {
    id: "saving",
    label: "Saving",
    note: "Saving this section…",
    meta: "WRITING 42 ROWS",
    dot: "bg-rx-sky",
  },
  {
    id: "saved",
    label: "Saved",
    note: "Section saved just now.",
    meta: "RUNS API - UPDATED 08:43",
    dot: "bg-rx-emerald",
  },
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

export default function SectionFooterExample() {
  const loop = useLivingLoop(PHASES.length)
  const [manualSaved, setManualSaved] = React.useState(false)
  const phase = manualSaved ? PHASES[2] : PHASES[loop.step]

  return (
    <section
      aria-label="Section footer preview"
      data-autoplay={loop.status}
      className="grid w-full gap-3 p-1"
      onPointerEnter={loop.pause}
      onPointerLeave={loop.resume}
      onFocusCapture={loop.pause}
      onBlurCapture={loop.resume}
    >
      <SectionFooter
        surface="muted"
        note={
          <span key={phase.id} className="s02-overlay-in inline-block">
            {phase.note}
          </span>
        }
        meta={
          <span className="inline-flex items-center gap-1.5">
            <span aria-hidden className={cn("size-1.5 rounded-full", phase.dot)} />
            {phase.label} / {phase.meta}
          </span>
        }
        actions={
          <Button
            size="sm"
            disabled={phase.id === "saved"}
            onClick={() => {
              loop.handOver()
              setManualSaved(true)
            }}
          >
            {phase.id === "saved" ? "Saved" : "Save section"}
          </Button>
        }
      >
        <a
          href="#method"
          onClick={(event) => event.preventDefault()}
          className="rounded-sm text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
        >
          Methodology
        </a>
        <a
          href="#exports"
          onClick={(event) => event.preventDefault()}
          className="rounded-sm text-sm font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
        >
          Export data
        </a>
      </SectionFooter>
    </section>
  )
}
