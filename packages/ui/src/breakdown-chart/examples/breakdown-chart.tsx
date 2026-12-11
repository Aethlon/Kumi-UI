import * as React from "react"

import { BreakdownChart, type BreakdownSeries } from "@kumi/ui/breakdown-chart"

const READINGS: BreakdownSeries[][] = [
  [
    {
      label: "Today",
      segments: [
        { name: "Input context", value: 420 },
        { name: "Tool payloads", value: 210 },
        { name: "Reasoning", value: 145 },
        { name: "Output text", value: 95 },
      ],
    },
    {
      label: "7D",
      segments: [
        { name: "Input context", value: 2810 },
        { name: "Tool payloads", value: 1640 },
        { name: "Reasoning", value: 980 },
        { name: "Output text", value: 640 },
      ],
    },
  ],
  [
    {
      label: "Today",
      segments: [
        { name: "Input context", value: 310 },
        { name: "Tool payloads", value: 340 },
        { name: "Reasoning", value: 120 },
        { name: "Output text", value: 180 },
      ],
    },
    {
      label: "7D",
      segments: [
        { name: "Input context", value: 2240 },
        { name: "Tool payloads", value: 1980 },
        { name: "Reasoning", value: 760 },
        { name: "Output text", value: 910 },
      ],
    },
  ],
]

export default function BreakdownChartDemo() {
  const [index, setIndex] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setIndex((value) => (value + 1) % READINGS.length), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
      <BreakdownChart unit="K TOK" data={READINGS[index]} />
    </div>
  )
}
