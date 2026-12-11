import * as React from "react"

import { RecommendationList, type RecommendationItem } from "@kumi/ui/recommendation-list"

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

const ITEMS: RecommendationItem[] = [
  {
    id: "cache",
    title: "Cache the usage query for 60s",
    rationale: "The dashboard re-runs this on every interaction.",
    impact: "high",
    confidence: 92,
    effort: "2h",
    category: "Performance",
  },
  {
    id: "archive",
    title: "Archive reports older than 90 days",
    rationale: "Shrinks the report index and speeds up search.",
    impact: "medium",
    confidence: 78,
    effort: "1h",
    category: "Storage",
  },
  {
    id: "alerts",
    title: "Group low-severity alerts into a daily digest",
    rationale: "Most alerts need no same-day action.",
    impact: "low",
    confidence: 64,
    effort: "30m",
    category: "Noise",
  },
]

const SELECTION_STAGES: string[][] = [[], ["cache"], ["cache", "archive"], ["alerts"]]

export default function RecommendationListExample() {
  const [applied, setApplied] = React.useState<string[]>([])
  const stageRef = React.useRef(0)
  const [selectedIds, setSelectedIds] = React.useState<string[]>(SELECTION_STAGES[0])
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % SELECTION_STAGES.length
    setSelectedIds(SELECTION_STAGES[stageRef.current])
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col gap-3">
      <RecommendationList
        title="Recommended next moves"
        subtitle="Ranked by expected impact. Select to compare, apply to act."
        items={ITEMS}
        selectedIds={selectedIds}
        onSelectionChange={(ids) => {
          loop.handOver()
          setSelectedIds(ids)
        }}
        onApply={(item) => {
          loop.handOver()
          setApplied((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]))
        }}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        Applied: {applied.length} · {applied.join(", ") || "none"}
      </p>
    </div>
  )
}
