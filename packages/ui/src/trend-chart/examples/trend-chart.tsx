import * as React from "react"

import { TrendChart } from "@kumi/ui/trend-chart"
import type { TrendPoint } from "@kumi/ui/trend-chart"

const LINE_STAGES: TrendPoint[][] = [
  [
    { label: "MON", value: 118 },
    { label: "TUE", value: 126 },
    { label: "WED", value: 141 },
    { label: "THU", value: 138 },
    { label: "FRI", value: 152 },
    { label: "SAT", value: 149 },
    { label: "SUN", value: 161 },
  ],
  [
    { label: "MON", value: 131 },
    { label: "TUE", value: 124 },
    { label: "WED", value: 136 },
    { label: "THU", value: 149 },
    { label: "FRI", value: 143 },
    { label: "SAT", value: 158 },
    { label: "SUN", value: 172 },
  ],
  [
    { label: "MON", value: 109 },
    { label: "TUE", value: 121 },
    { label: "WED", value: 129 },
    { label: "THU", value: 133 },
    { label: "FRI", value: 141 },
    { label: "SAT", value: 138 },
    { label: "SUN", value: 150 },
  ],
]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay cycles the relay trend through three
   weeks while the area and bar baselines hold still. It pauses on
   hover/focus, hands over permanently on the first interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

export default function TrendChartDemo() {
  const [index, setIndex] = React.useState(0)
  const { loopProps } = useLivingLoop(() => setIndex((current) => (current + 1) % LINE_STAGES.length))

  return (
    <div {...loopProps} className="grid w-full max-w-lg gap-8">
      <TrendChart
        title="Weekly active relays"
        kind="line"
        data={LINE_STAGES[index]}
        comparison={[110, 119, 124, 131, 136, 140, 145]}
      />
      <TrendChart
        title="Tokens per day"
        kind="area"
        height={160}
        formatValue={(value) => `${(value / 1000).toFixed(0)}K`}
        data={[
          { label: "MON", value: 48200 },
          { label: "TUE", value: 61900 },
          { label: "WED", value: 95400 },
          { label: "THU", value: 88300 },
          { label: "FRI", value: 112800 },
        ]}
      />
      <TrendChart
        title="Runs by day"
        kind="bar"
        height={160}
        data={[
          { label: "MON", value: 34 },
          { label: "TUE", value: 41 },
          { label: "WED", value: 58 },
          { label: "THU", value: 49 },
          { label: "FRI", value: 63 },
        ]}
        comparison={[30, 32, 38, 40, 42]}
      />
    </div>
  )
}
