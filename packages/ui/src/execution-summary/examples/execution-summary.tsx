import * as React from "react"

import { ExecutionSummary } from "@kumi/ui/execution-summary"

const OUTCOMES = [
  {
    outcome: "complete",
    summary: "Settings panels consolidated into one shell. Type checking and lint pass.",
    metrics: [
      { label: "Duration", value: "2.4S" },
      { label: "Tokens", value: "68.4K" },
      { label: "Files", value: "14" },
    ],
  },
  {
    outcome: "failed",
    summary: "One boundary check failed: a legacy panel imports a raw primitive.",
    metrics: [
      { label: "Duration", value: "3.1S" },
      { label: "Tokens", value: "71.2K" },
      { label: "Files", value: "14" },
    ],
  },
  {
    outcome: "waiting on review",
    summary: "Patch is ready and queued for a second pair of eyes before merge.",
    metrics: [
      { label: "Duration", value: "1.8S" },
      { label: "Tokens", value: "52.9K" },
      { label: "Files", value: "12" },
    ],
  },
]
const LOOP_MS = 2800

/* Calm autoplay: cycles state every ~2.8s, pauses on hover/focus, hands over
   permanently on interaction, and never runs under reduced motion. */
function useLivingLoop(tick: () => void) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const tickRef = React.useRef(tick)
  React.useEffect(() => {
    tickRef.current = tick
  })
  React.useEffect(() => {
    if (paused || handedOver) return
    const media =
      typeof window.matchMedia === "function"
        ? window.matchMedia("(prefers-reduced-motion: reduce)")
        : null
    if (media?.matches) return
    const timer = window.setInterval(() => tickRef.current(), LOOP_MS)
    return () => window.clearInterval(timer)
  }, [paused, handedOver])
  return {
    handOver: () => setHandedOver(true),
    loopProps: {
      onMouseEnter: () => setPaused(true),
      onMouseLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
    },
  }
}

export default function ExecutionSummaryDemo() {
  const [index, setIndex] = React.useState(0)
  const { handOver, loopProps } = useLivingLoop(() => {
    setIndex((current) => (current + 1) % OUTCOMES.length)
  })
  const current = OUTCOMES[index] ?? OUTCOMES[0]!

  return (
    <div
      className="flex w-full flex-col gap-3"
      {...loopProps}
      onClickCapture={handOver}
    >
      <ExecutionSummary
        outcome={current.outcome}
        summary={current.summary}
        metrics={current.metrics}
      />
      <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
        Cycle {index + 1} / {OUTCOMES.length} · interact to hold this outcome
      </p>
    </div>
  )
}
