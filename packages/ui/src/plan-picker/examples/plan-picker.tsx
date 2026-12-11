import * as React from "react"

import { PlanPicker } from "../plan-picker"

const PLANS = [
  {
    value: "starter",
    title: "Starter",
    description: "For side projects",
    price: 0,
    period: "/ MO",
    features: ["3 projects", "Community support"],
  },
  {
    value: "pro",
    title: "Pro",
    description: "For growing teams",
    price: 20,
    period: "/ MO",
    badge: "POPULAR",
    features: ["Unlimited projects", "Priority support"],
  },
  {
    value: "team",
    title: "Team",
    description: "For companies",
    price: 49,
    period: "/ MO",
    features: ["SSO / SAML", "Audit log"],
  },
]

const STAGES = PLANS.map((plan) => plan.value)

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

export default function PlanPickerExample() {
  const [plan, setPlan] = React.useState(STAGES[1] as string)
  const stageRef = React.useRef(1)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setPlan(STAGES[stageRef.current] as string)
  })

  return (
    <div {...loop} className="grid w-full max-w-2xl gap-3">
      <PlanPicker plans={PLANS} value={plan} onValueChange={setPlan} />
    </div>
  )
}
