import { useEffect, useRef, useState } from "react"

import { Slider } from "@kumi/ui/slider"
import { useDemoValues } from "@kumi/ui/playground"

type SliderValues = { value: number }

const LEVEL_STAGES = [20, 45, 70, 90] as const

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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function SliderDemo() {
  const v = useDemoValues<SliderValues>("slider")
  const [level, setLevel] = useState(v.value)
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % LEVEL_STAGES.length
    setLevel(LEVEL_STAGES[stageRef.current])
  })

  useEffect(() => {
    setLevel(v.value)
  }, [v.value])

  return (
    <div {...loop} className="grid w-full max-w-sm gap-5">
      <div className="flex items-baseline justify-between">
        <span className="font-normal text-sm text-foreground">Throttle</span>
        <span aria-live="polite" className="font-dotmatrix text-sm text-muted-foreground">
          {level}%
        </span>
      </div>
      <Slider
        aria-label="Throttle"
        value={[level]}
        onValueChange={(value) =>
          setLevel(Array.isArray(value) ? (value[0] ?? 0) : value)
        }
        min={0}
        max={100}
        step={5}
      />
    </div>
  )
}
