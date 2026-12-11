import * as React from "react"

import { KeyFindings } from "@kumi/ui/key-findings"

import type { KeyFinding, KeyFindingSeverity } from "../key-findings.types"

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

const FINDINGS: KeyFinding[] = [
  {
    id: "F-101",
    title: "Checkout conversion dropped 8% after the pricing change",
    detail: "The dip concentrates on mobile Safari sessions between 18:00 and 21:00.",
    severity: "critical",
    score: 92,
    source: "funnel · wk42",
  },
  {
    id: "F-102",
    title: "Two enterprise accounts are nearing their seat limit",
    detail: "Usage forecasts cross 95% of licensed seats within three weeks.",
    severity: "high",
    score: 78,
    source: "billing",
  },
  {
    id: "F-103",
    title: "Search latency improved after the index rebuild",
    detail: "p95 fell from 340ms to 210ms across all regions.",
    severity: "info",
    score: 64,
    source: "infra",
  },
  {
    id: "F-104",
    title: "Legacy webhook retries still use the old endpoint",
    severity: "medium",
    source: "platform",
  },
]

const STAGES: Array<"all" | KeyFindingSeverity> = ["all", "critical", "high", "info", "all"]

export default function KeyFindingsDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const filter = STAGES[stage] ?? "all"
  const visible = filter === "all" ? FINDINGS : FINDINGS.filter((finding) => finding.severity === filter)

  return (
    <div {...loop.loopProps} className="flex w-full max-w-md flex-col gap-3">
      <KeyFindings
        key={filter}
        findings={visible}
        description="Signals that need a decision this week."
        emptyMessage="No findings at this severity."
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
        Showing: {filter} · {visible.length} of {FINDINGS.length}
      </p>
    </div>
  )
}
