import * as React from "react"

import { ComplianceCard, type ComplianceStatus } from "@kumi/ui/compliance-card"

/* Living preview: the first control cycles status and progress on a calm
   beat, pauses on hover/focus, hands over permanently on the first
   interaction (for example "Mark reviewed"), and stays static under
   prefers-reduced-motion. */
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

const STAGES: { status: ComplianceStatus; progress: number; evidenceCount: number }[] = [
  { status: "partial", progress: 68, evidenceCount: 24 },
  { status: "compliant", progress: 100, evidenceCount: 41 },
  { status: "non-compliant", progress: 42, evidenceCount: 9 },
  { status: "pending", progress: 15, evidenceCount: 3 },
]

export function ComplianceCardExample() {
  const [stage, setStage] = React.useState(0)
  const [reviewed, setReviewed] = React.useState(false)
  const loop = useLivingLoop(() => {
    setStage((prev) => (prev + 1) % STAGES.length)
    setReviewed(false)
  })
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <ComplianceCard
        title="Access control"
        framework="SOC 2 CC6.1"
        status={current.status}
        progress={current.progress}
        evidenceCount={current.evidenceCount}
        nextReview="2026-09-30"
        acknowledged={reviewed}
        onAcknowledge={() => setReviewed(true)}
      />
      <ComplianceCard
        title="Encryption at rest"
        framework="ISO 27001 A.10.1"
        status="compliant"
        progress={100}
        evidenceCount={41}
        nextReview="2026-11-15"
      />
    </div>
  )
}

export default ComplianceCardExample
