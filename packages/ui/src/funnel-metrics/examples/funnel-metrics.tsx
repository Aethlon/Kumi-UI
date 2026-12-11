import * as React from "react"

import { FunnelMetrics } from "@kumi/ui/funnel-metrics"
import type { FunnelStageMetric } from "@kumi/ui/funnel-metrics"

const STAGES: FunnelStageMetric[] = [
  { id: "visits", label: "Visits", value: 12000, detail: "All landing sessions in the period." },
  { id: "signups", label: "Signups", value: 4800 },
  { id: "activated", label: "Activated", value: 2150, detail: "Created a first project." },
  { id: "paid", label: "Paid", value: 640 },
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

function FunnelMetricsExample() {
  const [selectedId, setSelectedId] = React.useState<string>(STAGES[0].id)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setSelectedId(STAGES[stageRef.current].id)
  })

  return (
    <div className="w-full max-w-xl" {...loop}>
      <FunnelMetrics
        label="Activation funnel"
        stages={STAGES}
        selectedId={selectedId}
        onSelect={(stage) => setSelectedId(stage.id)}
      />
    </div>
  )
}

export { FunnelMetricsExample }
export default FunnelMetricsExample
