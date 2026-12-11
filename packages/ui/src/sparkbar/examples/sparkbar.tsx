import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { Sparkbar } from "@kumi/ui/sparkbar"

const LABELS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

const DATASETS: { title: string; data: number[] }[] = [
  { title: "Builds per day this week", data: [12, 19, 9, 24, 18, 27, 21] },
  { title: "Builds per day last week", data: [15, 11, 22, 17, 26, 14, 19] },
  { title: "Builds per day two weeks ago", data: [9, 14, 12, 20, 16, 23, 18] },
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

export default function SparkbarDemo() {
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
        Builds per day - hover or tab to a bar.
      </p>
      <Sparkbar data={dataset.data} labels={LABELS} tone="sky" aria-label={dataset.title} />
    </div>
  )
}
