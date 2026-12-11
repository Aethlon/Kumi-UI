import * as React from "react"

import { ModelUsage, type ModelUsageMetric } from "@kumi/ui/model-usage"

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

const METRICS: ModelUsageMetric[] = ["tokens", "cost", "requests"]

function ModelUsageExample() {
  const [metric, setMetric] = React.useState<ModelUsageMetric>("tokens")
  const loop = useLivingLoop(() =>
    setMetric((current) => {
      const index = METRICS.indexOf(current)
      return METRICS[(index + 1) % METRICS.length] ?? "tokens"
    }),
  )
  return (
    <div {...loop.loopProps} className="w-full max-w-xl">
      <ModelUsage
        metric={metric}
        onMetricChange={setMetric}
        companies={[
          {
            name: "Acme",
            models: [
              { label: "Mini", value: 4200000, tokens: 4200000, cost: 0.63, requests: 31000 },
              { label: "Standard", value: 2600000, tokens: 2600000, cost: 3.25, requests: 12000 },
              { label: "Pro", value: 900000, tokens: 900000, cost: 3.38, requests: 3000 },
            ],
          },
          {
            name: "Globex",
            models: [
              { label: "Mini", value: 1800000, tokens: 1800000, cost: 0.27, requests: 14000 },
              { label: "Standard", value: 3100000, tokens: 3100000, cost: 3.88, requests: 15000 },
            ],
          },
        ]}
      />
    </div>
  )
}

export { ModelUsageExample }
export default ModelUsageExample
