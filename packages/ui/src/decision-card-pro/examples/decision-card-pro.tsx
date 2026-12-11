import * as React from "react"

import { DecisionCardPro } from "@kumi/ui/decision-card-pro"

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

const STAGES = [
  { status: "proposed" as const, open: false },
  { status: "implemented" as const, open: true },
  { status: "superseded" as const, open: true },
]

export function DecisionCardProExample() {
  const [index, setIndex] = React.useState(1)
  const indexRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % STAGES.length
    setIndex(indexRef.current)
  })

  const stage = STAGES[index]

  return (
    <div {...loop.loopProps} className="flex w-full min-w-0 max-w-md flex-col gap-3">
      <DecisionCardPro
        key={index}
        title="Where should retention purges run?"
        chosen="Run purges in-region on the existing scheduler, gated by the legal-hold flag."
        rationale="Keeps data residency simple and reuses the hold check every job already performs. A dedicated service can follow once purge volume grows."
        alternatives={[
          { id: "a1", label: "Dedicated purge service", tradeoff: "Cleaner isolation and independent scaling, but a new service to operate and secure." },
          { id: "a2", label: "Existing scheduler, in-region", tradeoff: "Less isolation; fastest safe path using the current hold flag.", chosen: true },
          { id: "a3", label: "Vendor purge API", tradeoff: "Least operational work, but residency depends on the vendor’s regions." },
        ]}
        consequences={[
          "Purge job owners add hold checks to their runbooks",
          "Revisit when daily purge volume exceeds 1M rows",
        ]}
        owner={{ name: "Mara Jensen", role: "Data steward" }}
        decidedAt="2026-09-14"
        status={stage.status}
        defaultAlternativesOpen={stage.open}
      />
    </div>
  )
}

export default DecisionCardProExample
