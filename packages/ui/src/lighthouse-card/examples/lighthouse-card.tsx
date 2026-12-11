import * as React from "react"

import { LighthouseCard } from "@kumi/ui/lighthouse-card"

/* Deterministic optimisation-pass cycle for the living preview. */
const PERFORMANCE_STEPS = [72, 84, 96, 88] as const

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export function LighthouseCardExample() {
  const [step, setStep] = React.useState(0)
  const stepRef = React.useRef(0)

  const loop = useLivingLoop(() => {
    stepRef.current = (stepRef.current + 1) % PERFORMANCE_STEPS.length
    setStep(stepRef.current)
  })

  return (
    <div {...loop.loopProps} className="grid w-full max-w-md gap-4">
      <LighthouseCard
        url="app.example.com"
        scores={[
          { label: "Performance", score: PERFORMANCE_STEPS[step] ?? 72 },
          { label: "Accessibility", score: 96 },
          { label: "Best practices", score: 88 },
          { label: "SEO", score: 100 },
        ]}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        PERFORMANCE / {PERFORMANCE_STEPS[step] ?? 72}
      </p>
      <LighthouseCard title="Empty audit" scores={[]} />
    </div>
  )
}

export default LighthouseCardExample
