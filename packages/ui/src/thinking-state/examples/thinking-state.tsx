import * as React from "react"

import { ThinkingState } from "@kumi/ui/thinking-state"

const ALL_STEPS = [
  "Verified backoff jitter variance matches AWS specification.",
  "Traced duplicate Retry-After headers in eu-west ingress.",
  "Preparing minimal diff without changing public exports.",
] as const

const PHASES = [
  { active: true, stepCount: 1 },
  { active: true, stepCount: 2 },
  { active: true, stepCount: 3 },
  { active: false, stepCount: 3 },
] as const

/* Living preview: reasoning advances, then settles to Done, on a calm 2.6s
   loop. It pauses on hover or focus, hands over permanently on the first
   interaction (the header toggle stays yours), and stays static under
   prefers-reduced-motion. */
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
    onClick: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export default function ThinkingStateDemo() {
  const [phase, setPhase] = React.useState(0)
  const loop = useLivingLoop(() => {
    setPhase((current) => (current + 1) % PHASES.length)
  })
  const current = PHASES[phase] ?? PHASES[0]

  return (
    <div {...loop} className="flex w-full min-w-0 flex-col gap-3">
      <ThinkingState
        title="Reasoning across repository"
        elapsedSeconds={6 + phase}
        sources={["retry.ts", "otel-spans", "README.md"]}
        steps={[...ALL_STEPS.slice(0, current.stepCount)]}
        active={current.active}
      />
      <p
        role="status"
        className="font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums"
      >
        phase {String(phase + 1).padStart(2, "0")} / {String(PHASES.length).padStart(2, "0")} ·{" "}
        {current.active ? "Running" : "Done"} · {current.stepCount}{" "}
        {current.stepCount === 1 ? "step" : "steps"}
      </p>
    </div>
  )
}
