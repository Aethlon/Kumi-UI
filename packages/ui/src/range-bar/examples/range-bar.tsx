import * as React from "react"

import { RangeBar } from "@kumi/ui/range-bar"

const PRICES = [
  12, 24, 39, 49, 59, 74, 89, 99, 119, 129, 149, 169, 179, 199, 219, 249, 269, 299, 329, 349,
  379, 399, 429, 459, 489,
]

const PRESETS: [number, number][] = [
  [0, 500],
  [0, 150],
  [150, 350],
  [350, 500],
]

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
    onKeyDown: (event: React.KeyboardEvent) => {
      if (event.key !== "Tab") setHandedOver(true)
    },
  }
}

function RangeBarExample() {
  const [range, setRange] = React.useState<[number, number]>(PRESETS[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PRESETS.length
    setRange(PRESETS[stageRef.current])
  })
  const inRange = PRICES.filter((price) => price >= range[0] && price <= range[1]).length

  return (
    <div {...loop} className="grid w-full max-w-xl gap-4">
      <RangeBar
        label="Price range"
        value={range}
        onValueChange={setRange}
        min={0}
        max={500}
        step={10}
        formatValue={(v) => `$${v}`}
        marks={[
          { value: 150, label: "Starter" },
          { value: 350, label: "Pro" },
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {inRange}/{PRICES.length} products in range
      </p>
    </div>
  )
}

export { RangeBarExample }
export default RangeBarExample
