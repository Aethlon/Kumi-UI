import * as React from "react"
import { Bar, BarChart, CartesianGrid, Cell, XAxis } from "recharts"

import type { ChartConfig } from "@kumi/ui/chart"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@kumi/ui/chart"

const config = {
  runs: { label: "Runs", color: "var(--chart-1)" },
} satisfies ChartConfig

type StageDatum = { day: string; runs: number }

const STAGES: StageDatum[][] = [
  [
    { day: "MON", runs: 240 },
    { day: "TUE", runs: 190 },
    { day: "WED", runs: 320 },
    { day: "THU", runs: 280 },
    { day: "FRI", runs: 360 },
  ],
  [
    { day: "MON", runs: 180 },
    { day: "TUE", runs: 260 },
    { day: "WED", runs: 220 },
    { day: "THU", runs: 340 },
    { day: "FRI", runs: 300 },
  ],
  [
    { day: "MON", runs: 310 },
    { day: "TUE", runs: 340 },
    { day: "WED", runs: 280 },
    { day: "THU", runs: 380 },
    { day: "FRI", runs: 420 },
  ],
]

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

export default function ChartDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((value) => (value + 1) % STAGES.length))
  const data = STAGES[stage]

  return (
    <div {...loop.loopProps} className="w-full min-w-0">
      <ChartContainer config={config} className="h-64 w-full">
        <BarChart data={data} accessibilityLayer>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
          <Bar
            dataKey="runs"
            radius={4}
            fill="var(--color-runs)"
            isAnimationActive
            animationDuration={300}
            animationEasing="ease-out"
          >
            {data.map((entry, index) => (
              <Cell
                key={entry.day}
                fill={index === 4 ? "var(--chart-2)" : "var(--color-runs)"}
              />
            ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
