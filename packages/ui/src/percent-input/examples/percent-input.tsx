import * as React from "react"

import { PercentInput } from "@kumi/ui/percent-input"

const STAGES: Array<number | null> = [42.5, 10, 75, 18]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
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

export default function PercentInputDemo() {
  const [value, setValue] = React.useState<number | null>(STAGES[0] as number)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setValue(STAGES[stageRef.current] as number | null)
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-6">
      <PercentInput label="Discount" hint="Between 0% and 100%." value={value} onValueChange={setValue} />
      <p
        key={String(value)}
        className="s02-pop-in w-fit font-dotmatrix text-xs text-muted-foreground"
        style={{ animationDuration: "200ms" }}
      >
        COMMITTED {value === null ? "—" : value + "%"} · FRACTION {value === null ? "—" : (value / 100).toFixed(4)}
      </p>
      <PercentInput label="Overflow" defaultValue={140} error="Enter a value between 0% and 100%." />
      <PercentInput label="Locked rate" defaultValue={15} disabled />
    </div>
  )
}
