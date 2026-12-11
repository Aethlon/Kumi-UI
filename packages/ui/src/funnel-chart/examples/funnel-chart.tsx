import * as React from "react"

import { FunnelChart } from "@kumi/ui/funnel-chart"
import type { FunnelStage } from "@kumi/ui/funnel-chart"

const THIS_PERIOD: FunnelStage[] = [
  { label: "Visits", value: 12000 },
  { label: "Signups", value: 4800 },
  { label: "Activated", value: 2150 },
  { label: "Paid", value: 640 },
]

const LAST_PERIOD: FunnelStage[] = [
  { label: "Visits", value: 10400 },
  { label: "Signups", value: 3900 },
  { label: "Activated", value: 1780 },
  { label: "Paid", value: 512 },
]

const DATASETS = [THIS_PERIOD, LAST_PERIOD]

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

export default function FunnelChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % DATASETS.length))

  return (
    <div className="w-full" {...loop}>
      <FunnelChart stages={DATASETS[stage]} />
    </div>
  )
}
