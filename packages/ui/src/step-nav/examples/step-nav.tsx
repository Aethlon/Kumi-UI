import * as React from "react"

import { Button } from "@kumi/ui/button"
import { StepNav } from "@kumi/ui/step-nav"

const steps = [
  { id: "account", label: "Account", description: "Name and email" },
  { id: "profile", label: "Profile", description: "Workspace details" },
  { id: "review", label: "Review", description: "Confirm and finish" },
]

/* Living preview: a calm autoplay advancing the current step. It pauses on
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
    handOver,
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

export default function StepNavExample() {
  const [current, setCurrent] = React.useState(1)
  const loop = useLivingLoop(() => setCurrent((value) => (value + 1) % steps.length))

  return (
    <div {...loop.loopProps} className="flex w-full max-w-lg flex-col gap-5">
      <StepNav steps={steps} current={current} onStepClick={(index) => setCurrent(index)} />
      <p
        key={current}
        className="s02-reveal font-dotmatrix text-xs text-muted-foreground tabular-nums"
        style={{ animationDuration: "200ms" }}
      >
        STEP {String(current + 1).padStart(2, "0")} / {String(steps.length).padStart(2, "0")} -{" "}
        {steps[current]?.label.toUpperCase()}
      </p>
      <div className="flex gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={current === 0}
          onClick={() => setCurrent((value) => Math.max(0, value - 1))}
        >
          Back
        </Button>
        <Button
          size="sm"
          disabled={current === steps.length - 1}
          onClick={() => setCurrent((value) => Math.min(steps.length - 1, value + 1))}
        >
          Continue
        </Button>
        <span className="self-center text-xs font-normal text-muted-foreground">
          Completed steps are clickable.
        </span>
      </div>
    </div>
  )
}

export { StepNavExample }
