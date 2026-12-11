import * as React from "react"

import { ThresholdPanel, type ThresholdPanelItem } from "@kumi/ui/threshold-panel"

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

const LATENCY_STAGES = [700, 760, 842, 880]
const ERROR_STAGES = [1.2, 1.8, 2.4, 2.9]

export function ThresholdPanelExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % LATENCY_STAGES.length))
  const items: ThresholdPanelItem[] = [
    { id: "latency", label: "p95 latency", value: LATENCY_STAGES[stage] ?? 700, threshold: 800, unit: "ms", operator: "above" },
    { id: "errors", label: "error rate", value: ERROR_STAGES[stage] ?? 1.2, threshold: 2, unit: "%", operator: "above", decimals: 1 },
    { id: "cpu", label: "CPU util", value: 61, threshold: 85, unit: "%", operator: "above" },
    { id: "cache", label: "cache hit rate", value: 88, threshold: 90, unit: "%", operator: "below", decimals: 0 },
    { id: "queue", label: "queue depth", value: 214, threshold: 500, operator: "above" },
  ]

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-4">
      <ThresholdPanel items={items} />
      <ThresholdPanel
        title="Database limits"
        items={[
          { id: "conns", label: "open connections", value: 412, threshold: 600 },
          { id: "locks", label: "lock waits / min", value: 17, threshold: 5 },
        ]}
      />
    </div>
  )
}

export default ThresholdPanelExample
