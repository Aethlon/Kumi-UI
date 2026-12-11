import * as React from "react"

import { StepsSlider } from "@kumi/ui/steps-slider"
import { Progress } from "@kumi/ui/progress"
import { useDemoValues } from "@kumi/ui/playground"

type Values = {
  size: "md" | "sm"
  disabled: boolean
}

/* Living preview: deterministic 2.6s autoplay of the primary state change.
   Pauses on hover/focus, hands over permanently on first interaction,
   static under prefers-reduced-motion. Timers cleaned up on unmount. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return undefined
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return undefined
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: (event: React.FocusEvent) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      },
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

const PRESETS = [20, 35, 50, 80, 10] as const

function StepsSliderExample() {
  const v = useDemoValues<Values>("steps-slider")
  const [steps, setSteps] = React.useState<number>(20)
  const loop = useLivingLoop(() => {
    setSteps((current) => {
      const index = PRESETS.indexOf(current as (typeof PRESETS)[number])
      return PRESETS[(index + 1) % PRESETS.length] ?? PRESETS[0]
    })
  })

  return (
    <div {...loop.loopProps} className="flex w-full max-w-sm min-w-0 flex-col gap-3">
      <StepsSlider value={steps} onValueChange={setSteps} size={v.size} disabled={v.disabled} />
      <Progress value={steps} aria-label="Steps as percentage of maximum" />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {steps} STEPS · ~{(steps * 0.4).toFixed(1)}S ESTIMATE
      </p>
    </div>
  )
}

export { StepsSliderExample }
export default StepsSliderExample
