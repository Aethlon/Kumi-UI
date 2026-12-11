import * as React from "react"

import { MeasurementInput } from "@kumi/ui/measurement-input"

const STEPS = [
  { value: "72.5", unit: "kg" },
  { value: "72.5", unit: "lb" },
  { value: "160", unit: "lb" },
]

function MeasurementInputExample() {
  const [, setStep] = React.useState(0)
  const [mass, setMass] = React.useState(STEPS[0].value)
  const [massUnit, setMassUnit] = React.useState(STEPS[0].unit)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setMass(STEPS[next].value)
        setMassUnit(STEPS[next].unit)
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="flex w-full max-w-sm flex-col gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <MeasurementInput
        label="Mass"
        units={["kg", "g", "lb", "oz"]}
        value={mass}
        unit={massUnit}
        onValueChange={(value, unit) => {
          setHanded(true)
          setMass(value)
          setMassUnit(unit)
        }}
        onUnitChange={(unit) => {
          setHanded(true)
          setMassUnit(unit)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"mass=" + (mass || "—") + " " + massUnit}
      </p>
    </div>
  )
}

export { MeasurementInputExample }
export default MeasurementInputExample
