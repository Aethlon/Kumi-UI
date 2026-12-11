import * as React from "react"

import { PerfBudget, type PerfBudgetItem } from "@kumi/ui/perf-budget"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const INITIAL: PerfBudgetItem[] = [
  { id: "js", label: "JavaScript", current: 182, budget: 200, unit: "KB" },
  { id: "css", label: "CSS", current: 34, budget: 50, unit: "KB" },
  { id: "img", label: "Images", current: 96, budget: 150, unit: "KB" },
]

const JS_VALUES = [206, 188, 216, 182]

export default function PerfBudgetExample() {
  const [budgets, setBudgets] = React.useState<PerfBudgetItem[]>(INITIAL)
  const stepRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    const value = JS_VALUES[stepRef.current % JS_VALUES.length]
    stepRef.current += 1
    if (value === undefined) return
    setBudgets((prev) => prev.map((item, index) => (index === 0 ? { ...item, current: value } : item)))
  })

  return (
    <div {...loop} className="w-full max-w-md">
      <PerfBudget budgets={budgets} />
    </div>
  )
}
