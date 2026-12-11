import * as React from "react"

import { ExecutiveSummary, type ExecutiveMetric } from "@kumi/ui/executive-summary"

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

const STAGES: {
  headline: string
  summary: string
  metrics: ExecutiveMetric[]
  highlights: string[]
}[] = [
  {
    headline: "Growth held while churn hit its lowest level this year.",
    summary:
      "Two enterprise deals slipped into Q4, but expansion revenue and a cleared support backlog leave the annual target intact.",
    metrics: [
      { id: "rev", label: "Revenue", value: "$4.2M", delta: "+8% QoQ", trend: "up" },
      { id: "churn", label: "Churn", value: "1.9%", delta: "-0.4pt QoQ", trend: "down" },
      { id: "nps", label: "NPS", value: "52", delta: "Flat QoQ", trend: "flat" },
      { id: "runway", label: "Runway", value: "21 mo", delta: "+2 mo", trend: "up" },
    ],
    highlights: [
      "Expansion drove the growth — new logos were flat.",
      "Hiring freeze funds the support expansion.",
    ],
  },
  {
    headline: "Expansion revenue offset two enterprise deals slipping to Q4.",
    summary:
      "Existing accounts grew 11% while new-logo intake stayed flat, keeping the annual target in reach.",
    metrics: [
      { id: "rev", label: "Revenue", value: "$4.4M", delta: "+11% QoQ", trend: "up" },
      { id: "churn", label: "Churn", value: "2.1%", delta: "+0.2pt QoQ", trend: "down" },
      { id: "nps", label: "NPS", value: "54", delta: "+2 QoQ", trend: "up" },
      { id: "runway", label: "Runway", value: "22 mo", delta: "+1 mo", trend: "up" },
    ],
    highlights: [
      "Top decile accounts drove most of the expansion.",
      "New-logo intake stayed flat for a second quarter.",
    ],
  },
  {
    headline: "Support backlog cleared ahead of the holiday peak.",
    summary:
      "Median first response fell to 22 minutes; the cleared queue frees the team for peak-season coverage.",
    metrics: [
      { id: "rev", label: "Revenue", value: "$4.3M", delta: "+9% QoQ", trend: "up" },
      { id: "churn", label: "Churn", value: "1.8%", delta: "-0.5pt QoQ", trend: "down" },
      { id: "nps", label: "NPS", value: "55", delta: "+3 QoQ", trend: "up" },
      { id: "runway", label: "Runway", value: "23 mo", delta: "+2 mo", trend: "up" },
    ],
    highlights: [
      "Median first response fell to 22 minutes.",
      "Hiring freeze funds the support expansion.",
    ],
  },
]

export default function ExecutiveSummaryExample() {
  const [stage, setStage] = React.useState(0)
  const [opened, setOpened] = React.useState(false)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="flex w-full max-w-2xl flex-col gap-3">
      <ExecutiveSummary
        title="Q3 executive summary"
        headline={current.headline}
        summary={current.summary}
        metrics={current.metrics}
        highlights={current.highlights}
        meta="Q3 · Updated Thu 17:00"
        onAction={() => setOpened(true)}
      />
      <p
        aria-live="polite"
        className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
      >
        {opened ? "Full summary opened" : "Full summary not opened yet"}
      </p>
    </div>
  )
}
