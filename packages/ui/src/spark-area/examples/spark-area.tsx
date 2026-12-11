import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { SparkArea } from "@kumi/ui/spark-area"

const LABELS = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"]

const DATASETS: { title: string; data: number[] }[] = [
  { title: "Requests per hour today", data: [42, 58, 51, 74, 66, 83, 79, 95] },
  { title: "Requests per hour yesterday", data: [35, 47, 62, 55, 71, 64, 78, 86] },
  { title: "Requests per hour last week", data: [28, 39, 44, 52, 49, 60, 57, 68] },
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

export default function SparkAreaDemo() {
  const [stageIndex, setStageIndex] = useState(0)
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % DATASETS.length
    setStageIndex(stageRef.current)
  })
  const dataset = DATASETS[stageIndex]

  return (
    <div {...loop} className="flex w-full max-w-xs flex-col gap-2">
      <p className="text-xs font-normal text-muted-foreground">
        Requests per hour - hover or tab to a point.
      </p>
      <SparkArea data={dataset.data} labels={LABELS} tone="emerald" aria-label={dataset.title} />
    </div>
  )
}
