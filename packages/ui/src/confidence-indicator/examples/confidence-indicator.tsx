import * as React from "react"

import { ConfidenceIndicator } from "@kumi/ui/confidence-indicator"

/* Living preview: the three scores cycle deterministically, the bars tween
   between stages, and the loop pauses on hover/focus, hands over
   permanently on the first interaction, and stays static under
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

const STAGES = [
  { retrieval: 92, plan: 57, extraction: 23 },
  { retrieval: 84, plan: 71, extraction: 35 },
  { retrieval: 97, plan: 49, extraction: 18 },
] as const

export default function ConfidenceIndicatorDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((prev) => (prev + 1) % STAGES.length))
  const current = STAGES[stage] ?? STAGES[0]

  return (
    <div {...loop.loopProps} className="grid gap-4">
      <ConfidenceIndicator value={current.retrieval} label="Retrieval relevance" />
      <ConfidenceIndicator value={current.plan} label="Plan confidence" />
      <ConfidenceIndicator value={current.extraction} label="Extraction match" />
    </div>
  )
}
