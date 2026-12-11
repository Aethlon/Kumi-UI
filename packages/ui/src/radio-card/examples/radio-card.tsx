import * as React from "react"

import { RadioCard } from "../radio-card"

const PLANS = [
  { value: "starter", title: "Starter", description: "For side projects", meta: "$0" },
  { value: "pro", title: "Pro", description: "For growing teams", meta: "$20" },
  { value: "team", title: "Team", description: "For companies", meta: "$49" },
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
    onKeyDown: () => setHandedOver(true),
  }
}

export default function RadioCardExample() {
  const [selected, setSelected] = React.useState("pro")
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % PLANS.length
    setSelected(PLANS[stageRef.current].value)
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-2" role="group" aria-label="Plan">
      {PLANS.map((plan) => (
        <RadioCard
          key={plan.value}
          value={plan.value}
          title={plan.title}
          description={plan.description}
          meta={plan.meta}
          checked={selected === plan.value}
          onCheckedChange={(_, value) => setSelected(value)}
        />
      ))}
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        SELECTED: {selected.toUpperCase()}
      </p>
    </div>
  )
}
