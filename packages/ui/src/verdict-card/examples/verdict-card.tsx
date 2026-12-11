import * as React from "react"

import { VerdictCard, type VerdictOutcome } from "@kumi/ui/verdict-card"

const OUTCOMES: VerdictOutcome[] = ["approved", "needs-review", "escalated", "rejected"]

const COPY: Record<VerdictOutcome, { title: string; summary: string }> = {
  approved: {
    title: "Retention export approved",
    summary: "The Q3 customer export may proceed under the seven-year schedule.",
  },
  "needs-review": {
    title: "Export needs review",
    summary: "Two rows lack a consent receipt; confirm coverage before export.",
  },
  escalated: {
    title: "Export escalated to counsel",
    summary: "A legal hold conflicts with the requested deletion window.",
  },
  rejected: {
    title: "Export rejected",
    summary: "The destination bucket is not covered by the data-processing agreement.",
  },
}

const LOOP_MS = 2600

/* Living demo loop: cycles the outcome tile, badge tone and copy every
   2.6s. Hover/focus pauses it, any user interaction (including hiding the
   reasons) hands over for good, and reduced motion never starts it (the
   approved verdict stays). */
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
    pauseProps: {
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDownCapture: () => setEngaged(true),
    },
  }
}

export function VerdictCardExample() {
  const [index, setIndex] = React.useState(0)
  const { pauseProps } = useLivingLoop(() => {
    setIndex((prev) => prev + 1)
  })
  const outcome = OUTCOMES[index % OUTCOMES.length]
  const copy = COPY[outcome]

  return (
    <div className="flex w-full min-w-0 max-w-md flex-col gap-3" {...pauseProps}>
      <VerdictCard
        key={outcome}
        title={copy.title}
        summary={copy.summary}
        outcome={outcome}
        decidedBy={{ name: "Priya Nair", role: "Approver" }}
        decidedAt="2026-09-14 · 09:15 UTC"
        confidence={outcome === "approved" ? 92 : 64}
        reasons={[
          "Consent coverage verified for all 4,182 rows",
          "Legal hold check returned no conflicts",
          "Destination bucket is inside the EU region",
        ]}
      />
    </div>
  )
}

export default VerdictCardExample
