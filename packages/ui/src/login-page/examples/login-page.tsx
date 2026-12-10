import * as React from "react"

import { LoginPage } from "@kumi/ui/login-page"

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

export default function LoginPageDemo() {
  const [tick, setTick] = React.useState(0)
  const loop = useLivingLoop(() => setTick((value) => (value + 1) % 7))
  const stats = [
    { label: "Uptime", value: "99.98%" },
    { label: "Runs today", value: (1284 + tick).toLocaleString("en-US") },
    { label: "Median latency", value: "412ms" },
  ]

  return (
    <div {...loop} className="w-full max-w-4xl">
      <LoginPage stats={stats} />
    </div>
  )
}
