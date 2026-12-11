import * as React from "react"

import { ToggleCard } from "../toggle-card"

const STAGES = [
  { email: true, push: false },
  { email: true, push: true },
  { email: false, push: true },
  { email: false, push: false },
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

export default function ToggleCardExample() {
  const [email, setEmail] = React.useState(STAGES[0].email)
  const [push, setPush] = React.useState(STAGES[0].push)
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setEmail(STAGES[stageRef.current].email)
    setPush(STAGES[stageRef.current].push)
  })
  return (
    <div {...loop} className="grid w-full max-w-sm gap-2" role="group" aria-label="Notifications">
      <ToggleCard title="Email notifications" description="Daily digest at 9am" checked={email} onCheckedChange={setEmail} />
      <ToggleCard title="Push notifications" description="Immediate alerts" checked={push} onCheckedChange={setPush} />
      <p className="flex items-center gap-2 font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        <span
          aria-hidden
          className={`size-1.5 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none ${email || push ? "bg-rx-emerald" : "bg-muted-foreground/40"}`}
        />
        EMAIL: {email ? "ON" : "OFF"} · PUSH: {push ? "ON" : "OFF"}
      </p>
    </div>
  )
}
