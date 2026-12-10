import * as React from "react"

import { Button } from "@kumi/ui/button"
import { SpendMeter } from "@kumi/ui/spend-meter"

const BASE_BUCKETS = [2.1, 4.8, 1.2, 6.4, 3.9]

export function SpendMeterExample() {
  const [step, setStep] = React.useState(0)
  const [auto, setAuto] = React.useState(true)
  const paused = React.useRef(false)

  React.useEffect(() => {
    if (!auto) return
    if (typeof window === "undefined") return
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
    const timer = window.setInterval(() => {
      if (!paused.current) setStep((value) => value + 1)
    }, 2600)
    return () => window.clearInterval(timer)
  }, [auto])

  const cycle = step % 3
  const today = Math.round((18.4 + cycle * 2.4) * 100) / 100
  const buckets = BASE_BUCKETS.map(
    (value, index) => Math.round((value + cycle * 0.8 + index * 0.05) * 100) / 100,
  )

  return (
    <div
      className="grid w-full max-w-md gap-3"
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
      <SpendMeter todaySpend={today} dailyLimit={25} yesterdaySpend={14.2} buckets={buckets} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="outline" size="sm" onClick={() => setStep((value) => value + 1)}>
          Add run · $2.40
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {auto ? "AUTO" : "MANUAL"} / ${today.toFixed(2)}
        </p>
      </div>
      <SpendMeter label="Yesterday (no buckets)" todaySpend={14.2} dailyLimit={25} yesterdaySpend={14.2} />
    </div>
  )
}

export default SpendMeterExample
