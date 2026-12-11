import * as React from "react"

import { FlowMetrics } from "@kumi/ui/flow-metrics"
import type { FlowStepMetric } from "@kumi/ui/flow-metrics"

const THIS_WEEK: FlowStepMetric[] = [
  { id: "signup", label: "Signup", value: 4200, delta: 6.1, detail: "Organic and paid combined." },
  { id: "verify", label: "Verified", value: 3480, delta: 4.2 },
  { id: "activate", label: "Activated", value: 1760, delta: -2.4, detail: "First project created." },
  { id: "subscribe", label: "Subscribed", value: 640, delta: 11.8 },
]

const LAST_WEEK: FlowStepMetric[] = [
  { id: "signup", label: "Signup", value: 3960, delta: 0 },
  { id: "verify", label: "Verified", value: 3340, delta: 0 },
  { id: "activate", label: "Activated", value: 1805, delta: 0 },
  { id: "subscribe", label: "Subscribed", value: 572, delta: 0 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

function FlowMetricsExample() {
  /* Stage 0-3: this week, walking the selection. Stage 4-7: last week. */
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % 8))
  const steps = Math.floor(stage / 4) % 2 === 0 ? THIS_WEEK : LAST_WEEK
  const selectedId = steps[stage % steps.length].id

  return (
    <div className="w-full" {...loop}>
      <FlowMetrics
        label="Onboarding flow"
        steps={steps}
        selectedId={selectedId}
        onSelect={(_step, index) =>
          setStage((current) => Math.floor(current / 4) * 4 + index)
        }
      />
    </div>
  )
}

export { FlowMetricsExample }
export default FlowMetricsExample
