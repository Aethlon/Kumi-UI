import * as React from "react"

import { EvidenceCard } from "@kumi/ui/evidence-card"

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
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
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
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const STAGES: string[][] = [[], ["Retention schedule"], ["Retention schedule", "Consent latency"]]

export function EvidenceCardExample() {
  const [index, setIndex] = React.useState(0)
  const indexRef = React.useRef(0)
  const [verified, setVerified] = React.useState<string[]>([])
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STAGES.length
    setIndex(indexRef.current)
    setVerified(STAGES[indexRef.current])
  })

  function toggle(title: string, next: boolean) {
    loop.handOver()
    setVerified((prev) =>
      next ? [...new Set([...prev, title])] : prev.filter((item) => item !== title),
    )
  }

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <EvidenceCard
        key={`e1-${index}`}
        title="Retention schedule v9 §4.2"
        source={{ label: "Records policy", host: "policy.example.com", url: "https://example.com/policy" }}
        excerpt="Customer records are retained for seven years after account closure, then anonymised in place. Backups expire on the same schedule; legal holds suspend deletion until released by counsel."
        confidence={87}
        kind="document"
        defaultVerified={STAGES[index].includes("Retention schedule")}
        onVerifiedChange={(next) => toggle("Retention schedule", next)}
      />
      <EvidenceCard
        key={`e2-${index}`}
        title="Median consent-withdrawal latency: 41 minutes"
        source={{ label: "Warehouse query", host: "metrics.internal" }}
        excerpt="p50 latency from withdrawal request to suppression across all processors, trailing 30 days."
        confidence={62}
        kind="dataset"
        defaultVerified={STAGES[index].includes("Consent latency")}
        onVerifiedChange={(next) => toggle("Consent latency", next)}
      />
      <p aria-live="polite" className="px-1 font-dotmatrix text-[0.7rem] text-muted-foreground">
        {verified.length}/2 VERIFIED THIS SESSION
      </p>
    </div>
  )
}

export default EvidenceCardExample
