import * as React from "react"

import { ExperimentCard } from "@kumi/ui/experiment-card"
import type { ExperimentVariant } from "@kumi/ui/experiment-card"

const DATASETS: ExperimentVariant[][] = [
  [
    { id: "ctrl", name: "Control prompt", rate: "91.4%", points: [88, 90, 89, 91, 91] },
    { id: "treat", name: "Variant B · CoT guard", rate: "96.8%", points: [92, 94, 95, 96, 97] },
  ],
  [
    { id: "ctrl", name: "Control prompt", rate: "89.9%", points: [86, 88, 89, 90, 90] },
    { id: "treat", name: "Variant B · CoT guard", rate: "95.1%", points: [91, 93, 94, 95, 95] },
  ],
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

export default function ExperimentCardDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => setStage((s) => (s + 1) % DATASETS.length))

  return (
    <div className="w-full max-w-md" {...loop}>
      <ExperimentCard variants={DATASETS[stage]} />
    </div>
  )
}
