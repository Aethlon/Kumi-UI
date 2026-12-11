import * as React from "react"

import { ReasoningSummary } from "@kumi/ui/reasoning-summary"

const STEPS = [
  { label: "Analyzed the workspace", duration: "0.6s" },
  { label: "Identified 8 affected files", duration: "1.1s" },
  { label: "Planned the consolidation", duration: "0.9s" },
  { label: "Checked token usage", duration: "0.6s" },
]

// Deterministic 2.6s phases: thinking with a partial step list, complete and
// expanded (the static reduced-motion state), then complete and collapsed.
const PHASES = [
  { label: "Thinking · step 2/4", thinking: true, open: true, visible: 2 },
  { label: "Complete · 3.2s", thinking: false, open: true, visible: 4 },
  { label: "Complete · collapsed", thinking: false, open: false, visible: 4 },
] as const

export default function ReasoningSummaryDemo() {
  const [step, setStep] = React.useState(1)
  const [open, setOpen] = React.useState(true)
  const [paused, setPaused] = React.useState(false)
  const [stopped, setStopped] = React.useState(false)
  const [reduced] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
  const phase = PHASES[reduced ? 1 : step % PHASES.length]
  const thinking = phase.thinking
  const isOpen = stopped ? open : phase.open

  // Calm autoplay: advance the phase every 2.6s. Pauses on hover/focus,
  // hands over permanently the moment the user toggles the header, and
  // stays on the complete/expanded state under reduced motion.
  React.useEffect(() => {
    if (paused || stopped || reduced) return
    const timer = window.setTimeout(() => setStep((value) => value + 1), 2600)
    return () => window.clearTimeout(timer)
  }, [paused, stopped, reduced, step])

  const steps = STEPS.slice(0, phase.visible).map((stepItem, index) => ({
    ...stepItem,
    status:
      index === phase.visible - 1 && thinking
        ? ("active" as const)
        : ("done" as const),
  }))

  return (
    <div
      data-autoplay={
        stopped ? "handed-over" : reduced ? "static" : paused ? "paused" : "on"
      }
      className="flex w-full min-w-0 max-w-md flex-1 flex-col gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <ReasoningSummary
        steps={steps}
        status={thinking ? "thinking" : "complete"}
        totalDuration={thinking ? undefined : "3.2s"}
        open={isOpen}
        onOpenChange={(next) => {
          setStopped(true)
          setOpen(next)
        }}
        className="max-w-full"
      />
      <div className="flex items-center justify-between gap-3 px-1">
        <span
          aria-live="polite"
          className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase"
        >
          {stopped
            ? thinking
              ? "Thinking…"
              : isOpen
                ? "Complete · 3.2s"
                : "Complete · collapsed"
            : phase.label}
        </span>
      </div>
      <p className="px-1 text-xs font-normal text-muted-foreground">
        Click the header to collapse mid-run — the panel animates its height on
        an eased tween and the chevron turns with it.
      </p>
    </div>
  )
}
