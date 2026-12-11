import * as React from "react"

import { HealthScore } from "@kumi/ui/health-score"

const SCORES = [84, 93, 76]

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

export function HealthScoreExample() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % SCORES.length))
  const score = SCORES[stage]

  return (
    <div className="grid w-full max-w-md gap-4" {...loop}>
      <HealthScore
        score={score}
        breakdown={[
          { label: "Latency", score: Math.max(0, score - 6) },
          { label: "Errors", score: Math.min(100, score + 8) },
          { label: "Saturation", score: Math.max(0, score - 14) },
        ]}
      />
      <HealthScore label="Checkout health" score={38} />
    </div>
  )
}

export default HealthScoreExample
