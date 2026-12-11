import * as React from "react"

import { PerfCard, type PerfCardMetric } from "@kumi/ui/perf-card"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const INITIAL: PerfCardMetric[] = [
  { id: "lcp", label: "Largest Contentful Paint", score: 92, value: "1.9 s" },
  { id: "cls", label: "Cumulative Layout Shift", score: 96, value: "0.02" },
  { id: "inp", label: "Interaction to Next Paint", score: 78, value: "210 ms" },
  { id: "ttfb", label: "Time to First Byte", score: 88, value: "0.6 s" },
]

const LCP_SCORES = [74, 96, 84, 92]

export default function PerfCardExample() {
  const [metrics, setMetrics] = React.useState<PerfCardMetric[]>(INITIAL)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const score = LCP_SCORES[stepRef.current % LCP_SCORES.length]
    stepRef.current += 1
    if (score === undefined) return
    setMetrics((prev) => prev.map((metric, index) => (index === 0 ? { ...metric, score } : metric)))
  })

  return (
    <div {...loop} className="w-full max-w-md">
      <PerfCard
        title="Performance"
        url="kumi.dev/docs"
        measuredAt="08:42"
        metrics={metrics}
      />
    </div>
  )
}
