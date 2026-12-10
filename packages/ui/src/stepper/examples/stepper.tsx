import * as React from "react"

import { Button } from "@kumi/ui/button"
import { Stepper } from "@kumi/ui/stepper"

const STEPS = ["Dispatch", "Retrieve", "Synthesize", "Respond"]

export default function StepperDemo() {
  const [current, setCurrent] = React.useState(2)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (!paused.current) setCurrent((value) => (value >= STEPS.length ? 0 : value + 1))
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  return (
    <div
      className="grid gap-6 sm:grid-cols-2"
      onMouseEnter={() => {
        paused.current = true
      }}
      onMouseLeave={() => {
        paused.current = false
      }}
      onFocusCapture={() => {
        paused.current = true
      }}
      onBlurCapture={() => {
        paused.current = false
      }}
      onPointerDown={() => setAuto(false)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") setAuto(false)
      }}
    >
      <div className="flex flex-col gap-3">
        <Stepper steps={STEPS} current={current} />
        <div className="flex gap-2">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setCurrent((value) => Math.max(0, value - 1))}
            disabled={current === 0}
          >
            Back
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={() => setCurrent((value) => Math.min(STEPS.length, value + 1))}
            disabled={current >= STEPS.length}
          >
            Next step
          </Button>
        </div>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span>STEP {Math.min(current + 1, STEPS.length)} / {STEPS.length}</span>
          <span> · {auto ? "AUTO" : "MANUAL"}</span>
        </p>
      </div>
      <Stepper steps={["Compile", "Approve", "Deploy"]} current={0} />
    </div>
  )
}
