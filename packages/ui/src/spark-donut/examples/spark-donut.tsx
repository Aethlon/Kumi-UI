import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { SparkDonut, type SparkDonutSegment } from "@kumi/ui/spark-donut"

const DATASETS: { title: string; segments: SparkDonutSegment[] }[] = [
  {
    title: "Test outcomes: 842 passed, 37 flaky, 21 failed",
    segments: [
      { label: "Passed", value: 842, tone: "emerald" },
      { label: "Flaky", value: 37, tone: "amber" },
      { label: "Failed", value: 21, tone: "rose" },
    ],
  },
  {
    title: "Build outcomes: 96 passed, 4 failed",
    segments: [
      { label: "Passed", value: 96, tone: "emerald" },
      { label: "Failed", value: 4, tone: "rose" },
    ],
  },
]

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

export default function SparkDonutDemo() {
  const [stageIndex, setStageIndex] = useState(0)
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % DATASETS.length
    setStageIndex(stageRef.current)
  })
  const dataset = DATASETS[stageIndex]

  return (
    <div {...loop} className="flex w-full max-w-xs flex-col gap-2">
      <p className="text-xs font-normal text-muted-foreground">Test outcomes - hover or tab an arc.</p>
      <SparkDonut segments={dataset.segments} showLegend aria-label={dataset.title} />
    </div>
  )
}
