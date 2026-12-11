import * as React from "react"

import { ChoiceCard } from "../choice-card"

const SIZES = [
  { value: "small", title: "Small", description: "Up to 5 seats", meta: "S" },
  { value: "medium", title: "Medium", description: "6 to 20 seats", meta: "M" },
  { value: "large", title: "Large", description: "21 seats and up", meta: "L" },
]

const STAGES: string[] = ["small", "medium", "large"]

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

export default function ChoiceCardExample() {
  const [selected, setSelected] = React.useState(STAGES[1])
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setSelected(STAGES[stageRef.current])
  })

  return (
    <div {...loop} className="grid w-full max-w-sm gap-2" role="group" aria-label="Team size">
      {SIZES.map((size) => (
        <ChoiceCard
          key={size.value}
          name="team-size"
          value={size.value}
          title={size.title}
          description={size.description}
          meta={size.meta}
          checked={selected === size.value}
          onCheckedChange={(_, value) => setSelected(value)}
        />
      ))}
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        SELECTED: {selected.toUpperCase()}
      </p>
    </div>
  )
}
