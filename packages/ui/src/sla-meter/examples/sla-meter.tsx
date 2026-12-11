import { useEffect, useRef, useState, type KeyboardEvent } from "react"

import { SlaMeter } from "@kumi/ui/sla-meter"

const STAGES = [99.95, 99.82, 99.5, 99.98] as const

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

export function SlaMeterExample() {
  const [value, setValue] = useState<number>(STAGES[0])
  const stageRef = useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-md gap-4">
      <SlaMeter value={value} windowLabel="LAST 30 DAYS" breachMinutes={12} />
      <SlaMeter label="API availability" value={99.82} breachMinutes={78} />
    </div>
  )
}

export default SlaMeterExample
