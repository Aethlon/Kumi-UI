import * as React from "react"

import { SectionBlock } from "@kumi/ui/section-block"

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

type Stage = { align: "start" | "center"; surface: "default" | "muted" | "accent" }

const STAGES: Stage[] = [
  { align: "start", surface: "default" },
  { align: "center", surface: "default" },
  { align: "center", surface: "muted" },
  { align: "start", surface: "accent" },
]

export function SectionBlockExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-3xl flex-col gap-4">
      <SectionBlock
        id="section-block-example"
        eyebrow="Overview"
        sectionId="01"
        heading="A page section, composed"
        description="Eyebrow, heading, and description form the header; anything placed here becomes the section content."
        align={current.align}
        surface={current.surface}
      >
        <div className="grid gap-3 sm:grid-cols-3">
          {["Alpha", "Beta", "Gamma"].map((label) => (
            <div
              key={label}
              className="rounded-lg border border-border/35 bg-card px-4 py-3 text-sm font-normal text-foreground"
            >
              {label} content block
            </div>
          ))}
        </div>
      </SectionBlock>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        ALIGN / {current.align.toUpperCase()} · SURFACE / {current.surface.toUpperCase()}
      </p>
    </div>
  )
}

export default SectionBlockExample
