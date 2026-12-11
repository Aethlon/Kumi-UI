import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { ScatterChart } from "@kumi/ui/scatter-chart"

const LATENCY = [
  { label: "Alpha", x: 12, y: 30 },
  { label: "Beta", x: 28, y: 18 },
  { label: "Gamma", x: 45, y: 52 },
  { label: "Delta", x: 61, y: 44 },
  { label: "Echo", x: 34, y: 66 },
]

const COST = [
  { label: "Alpha", x: 20, y: 48 },
  { label: "Beta", x: 36, y: 41 },
  { label: "Gamma", x: 52, y: 29 },
  { label: "Delta", x: 68, y: 22 },
  { label: "Echo", x: 44, y: 58 },
]

const VIEWS = [
  { title: "Latency vs errors", data: LATENCY },
  { title: "Cost vs errors", data: COST },
] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = useState(false)
  const [handedOver, setHandedOver] = useState(false)
  const stepRef = useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  useEffect(() => {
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
    onKeyDown: (event: KeyboardEvent) => {
      if (event.key !== "Tab") setHandedOver(true)
    },
  }
}

export default function ScatterChartDemo() {
  const [viewIndex, setViewIndex] = useState(0)
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % VIEWS.length
    setViewIndex(stageRef.current)
  })
  const view = VIEWS[viewIndex]

  return (
    <div {...loop} className="flex w-full max-w-md flex-col gap-3">
      <ScatterChart data={[...view.data]} title={view.title} />
    </div>
  )
}
