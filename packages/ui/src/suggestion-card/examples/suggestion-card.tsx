import * as React from "react"

import { SuggestionCard } from "@kumi/ui/suggestion-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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

const STAGES = [
  {
    title: "Move the deploy window to 09:00",
    description: "Yesterday's 14:00 deploy collided with the incident bridge; mornings are quieter.",
    tone: "opportunity" as const,
    confidence: 81,
    meta: "Release agent · 08:42",
  },
  {
    title: "Pause the nightly backfill",
    description: "The backfill saturated the read replica twice this week.",
    tone: "caution" as const,
    confidence: 67,
    meta: "Infra agent · 07:15",
  },
  {
    title: "Batch notification emails hourly",
    description: "Threads arrive in bursts; one digest would cut interruptions by a third.",
    tone: "suggestion" as const,
    confidence: 74,
    meta: "Comms agent · 09:03",
  },
]

export default function SuggestionCardExample() {
  const [applied, setApplied] = React.useState(0)
  const [dismissed, setDismissed] = React.useState(0)
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <SuggestionCard
        key={stage}
        title={current.title}
        description={current.description}
        tone={current.tone}
        confidence={current.confidence}
        meta={current.meta}
        onApply={() => setApplied((value) => value + 1)}
        onDismiss={() => setDismissed((value) => value + 1)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Applied: {applied} · Dismissed: {dismissed}
      </p>
    </div>
  )
}
