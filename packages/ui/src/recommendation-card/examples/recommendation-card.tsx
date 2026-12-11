import * as React from "react"

import { RecommendationCard } from "@kumi/ui/recommendation-card"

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

const RECOMMENDATIONS = [
  {
    title: "Add hold checks to purge runbooks",
    summary: "Every purge job should verify the legal-hold flag before deleting anything.",
    impact: "high" as const,
    effort: "low" as const,
    confidence: 78,
    horizon: "now" as const,
    expectedBenefit: "Removes the last manual step before the Q3 audit.",
    owner: "Platform",
  },
  {
    title: "Backfill consent receipts for legacy rows",
    summary: "1,204 rows predate receipt capture; backfill from the signup event log.",
    impact: "medium" as const,
    effort: "high" as const,
    confidence: 61,
    horizon: "later" as const,
    expectedBenefit: "Closes the only open evidence gap flagged by counsel.",
    owner: "Growth",
  },
  {
    title: "Index the evidence export by matter",
    summary: "Exports rescan the full store today; a matter index cuts the scan to seconds.",
    impact: "high" as const,
    effort: "medium" as const,
    confidence: 84,
    horizon: "next" as const,
    expectedBenefit: "Audit evidence arrives in minutes instead of overnight.",
    owner: "Platform",
  },
]

export function RecommendationCardExample() {
  const [accepted, setAccepted] = React.useState<string[]>([])
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % RECOMMENDATIONS.length))
  const current = RECOMMENDATIONS[stage % RECOMMENDATIONS.length]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <RecommendationCard
        key={current.title}
        {...current}
        onAccept={() => {
          loop.handOver()
          setAccepted((prev) => [...prev, current.title])
        }}
        onDismiss={() => loop.handOver()}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        QUEUE {stage % RECOMMENDATIONS.length + 1} OF {RECOMMENDATIONS.length} · {accepted.length}{" "}
        ACCEPTED THIS SESSION
      </p>
    </div>
  )
}

export default RecommendationCardExample
