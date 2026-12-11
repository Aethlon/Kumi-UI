import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { RadialProgress } from "@kumi/ui/radial-progress"
import { useDemoValues } from "@kumi/ui/playground"

type RadialProgressValues = { value: number; accent: boolean }

const STAGES = [72, 38, 90, 56] as const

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

export default function RadialProgressDemo() {
  const v = useDemoValues<RadialProgressValues>("radial-progress")
  const [value, setValue] = useState(v.value)
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  useEffect(() => {
    setValue(v.value)
  }, [v.value])

  return (
    <div {...loop} className="flex flex-wrap items-center justify-center gap-6">
      <RadialProgress value={value} label="UPTIME" accent={v.accent} />
    </div>
  )
}
