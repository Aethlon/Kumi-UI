import * as React from "react"

import { ClaimCard, type ClaimVerdict } from "@kumi/ui/claim-card"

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

const CLAIMS: { claim: string; verdict: ClaimVerdict; supportCount: number; opposeCount: number }[] = [
  { claim: "Backups expire on the same seven-year schedule as live records.", verdict: "supported", supportCount: 4, opposeCount: 1 },
  { claim: "The purge job ran successfully last night.", verdict: "contested", supportCount: 2, opposeCount: 2 },
  { claim: "All partitions were purged in the last run.", verdict: "refuted", supportCount: 0, opposeCount: 3 },
]

export function ClaimCardExample() {
  const [index, setIndex] = React.useState(0)
  const loop = useLivingLoop(() => setIndex((prev) => (prev + 1) % CLAIMS.length))
  const current = CLAIMS[index % CLAIMS.length]

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <ClaimCard
        key={`${current.claim}-${index}`}
        claim={current.claim}
        verdict={current.verdict}
        supportCount={current.supportCount}
        opposeCount={current.opposeCount}
        confidence={current.verdict === "supported" ? 81 : 54}
        rationale="Sources are listed below the claim; expand to inspect them."
        sources={["Retention schedule v9 §4.2", "Run log 2026-09-11", "Warehouse query · metrics.internal"]}
      />
    </div>
  )
}

export default ClaimCardExample
