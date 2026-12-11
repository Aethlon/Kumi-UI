import * as React from "react"

import { PredictionCard } from "@kumi/ui/prediction-card"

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

export function PredictionCardExample() {
  const [ack, setAck] = React.useState(false)
  const [sharp, setSharp] = React.useState(false)
  const loop = useLivingLoop(() => {
    setSharp((value) => !value)
    setAck(false)
  })
  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-3">
      <PredictionCard
        label="Churn risk"
        value={sharp ? "12%" : "18%"}
        confidence={sharp ? 91 : 64}
        model="gbm-v4"
        horizon="next 30d"
        trend={sharp ? "down" : "up"}
        summary={sharp ? "Signals sharpened after the latest cohort landed." : "Early signals, still widening."}
        acknowledged={ack}
        onAcknowledge={() => setAck(true)}
      />
      <PredictionCard label="Capacity need" value="1,240" unit="req/s" confidence={77} model="linreg-v2" horizon="next 7d" />
    </div>
  )
}

export default PredictionCardExample
