import * as React from "react"

import { BurnRateCard } from "@kumi/ui/burn-rate-card"

/* Living preview: cycles normal -> ticket -> page burn states on a 2.6s
   loop; the bars tween between stages. Pauses on hover/focus, hands over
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
  { fast: 0.6, slow: 0.5, word: "NORMAL" },
  { fast: 1.2, slow: 1.4, word: "TICKET" },
  { fast: 2.4, slow: 1.2, word: "PAGE" },
] as const

export function BurnRateCardExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const current = STAGES[stage % STAGES.length]
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <BurnRateCard service="API platform" fastRate={current.fast} slowRate={current.slow} />
      <BurnRateCard service="Billing API" fastRate={0.9} slowRate={1.4} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {current.word} WINDOW · FAST ×{current.fast.toFixed(2)} · SLOW ×{current.slow.toFixed(2)}
      </p>
    </div>
  )
}

export default BurnRateCardExample
