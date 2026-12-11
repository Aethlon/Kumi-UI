import * as React from "react"

import { BillingSchedule, type BillingProduct } from "@kumi/ui/billing-schedule"

const STAGES: BillingProduct[][] = [
  [
    { id: "p1", name: "Agent worker seats", monthly: 45, qty: 12 },
    { id: "p2", name: "Dedicated eval sandbox", monthly: 180, qty: 2 },
  ],
  [
    { id: "p1", name: "Agent worker seats", monthly: 45, qty: 20 },
    { id: "p2", name: "Dedicated eval sandbox", monthly: 180, qty: 4 },
  ],
  [
    { id: "p1", name: "Agent worker seats", monthly: 45, qty: 6 },
    { id: "p2", name: "Dedicated eval sandbox", monthly: 180, qty: 1 },
  ],
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. The schedule keeps its state
   internally, so each stage remounts it with the next quantities. */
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

export default function BillingScheduleDemo() {
  const [stage, setStage] = React.useState(0)
  const loop = useLivingLoop(() => {
    setStage((prev) => (prev + 1) % STAGES.length)
  })

  return (
    <div {...loop} className="grid w-full max-w-xl">
      <BillingSchedule key={stage} initialProducts={STAGES[stage]} />
    </div>
  )
}
