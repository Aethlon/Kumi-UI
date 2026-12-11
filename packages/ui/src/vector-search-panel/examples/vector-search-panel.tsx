import * as React from "react"

import { Input } from "@kumi/ui/input"
import { VectorSearchPanel } from "@kumi/ui/vector-search-panel"

import type { VectorSearchResult } from "../vector-search-panel.types"

const RESULTS: VectorSearchResult[] = [
  { id: "v1", title: "Q4 revenue reconciliation", source: "finance_docs", kind: "chunk", score: 0.97, snippet: "Net revenue for Q4 after refunds and credits, reconciled against the ledger export." },
  { id: "v2", title: "Enterprise ARR by segment", source: "finance_docs", kind: "chunk", score: 0.93, snippet: "ARR split by segment with the top ten accounts called out." },
  { id: "v3", title: "Pricing change follow-up", source: "notes", kind: "chunk", score: 0.88, snippet: "Notes from the pricing review: watch conversion on mobile after the change." },
  { id: "v4", title: "Churn cohort analysis", source: "analytics", kind: "doc", score: 0.81, snippet: "Monthly churn by cohort and plan tier for the last four quarters." },
  { id: "v5", title: "Support macro audit", source: "support", kind: "doc", score: 0.64, snippet: "Audit of canned replies against current policy wording." },
]

const LOOP_MS = 2600
const THRESHOLDS = [0, 0.9, 0.7]

/* Living demo loop: steps the score threshold (all → 0.90+ → 0.70+) every
   2.6s so the result list and meters tween. Hover/focus pauses it, typing
   in the filter or any pointer interaction hands over for good, and
   reduced motion never starts it (all five hits stay). */
function useLivingLoop(tick: () => void, intervalMs = LOOP_MS) {
  const tickRef = React.useRef(tick)
  tickRef.current = tick
  const [engaged, setEngaged] = React.useState(false)
  const [paused, setPaused] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (engaged || paused || reduced) return
    const timer = window.setInterval(() => tickRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [engaged, paused, reduced, intervalMs])

  return {
    handOver: () => setEngaged(true),
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

export default function VectorSearchPanelDemo() {
  const [filter, setFilter] = React.useState("")
  const [step, setStep] = React.useState(0)
  const [selectedTitle, setSelectedTitle] = React.useState<string | null>(null)
  const { handOver, pauseProps } = useLivingLoop(() => {
    setStep((value) => (value + 1) % THRESHOLDS.length)
  })
  const threshold = THRESHOLDS[step]

  const visible = RESULTS.filter((result) => {
    const text = `${result.title} ${result.source ?? ""}`.toLowerCase()
    return result.score >= threshold && text.includes(filter.trim().toLowerCase())
  })

  return (
    <div className="flex w-full max-w-lg flex-col gap-3" {...pauseProps}>
      <Input
        aria-label="Filter results"
        placeholder="Filter by title or source…"
        value={filter}
        onChange={(event) => {
          handOver()
          setFilter(event.target.value)
        }}
      />
      <VectorSearchPanel
        query="quarterly revenue and churn"
        results={visible}
        onSelectResult={(result) => {
          handOver()
          setSelectedTitle(result.title)
        }}
      />
      {selectedTitle ? (
        <p aria-live="polite" className="text-sm font-normal text-muted-foreground">
          Selected: <span className="text-foreground">{selectedTitle}</span>
        </p>
      ) : null}
    </div>
  )
}
