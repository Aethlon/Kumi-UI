import * as React from "react"

import { LatLongInput, formatDMS, isValidLatLong, type LatLongValue } from "@kumi/ui/lat-long-input"

const PRESETS: Array<{ name: string; value: LatLongValue }> = [
  { name: "London", value: { latitude: "51.5074", longitude: "-0.1278" } },
  { name: "Sydney", value: { latitude: "-33.8688", longitude: "151.2093" } },
  { name: "New York", value: { latitude: "40.7128", longitude: "-74.0060" } },
]

export default function LatLongInputExample() {
  const [step, setStep] = React.useState(0)
  const [value, setValue] = React.useState<LatLongValue>(PRESETS[0].value)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % PRESETS.length
        setValue(PRESETS[next].value)
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="grid w-full max-w-md gap-4"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <LatLongInput
        label="Site location"
        value={value}
        onValueChange={(next) => {
          setHanded(true)
          setValue(next)
        }}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
        {isValidLatLong(value)
          ? `${handed ? "Custom" : PRESETS[step].name} · ${formatDMS(Number(value.latitude), "N", "S")} · ${formatDMS(Number(value.longitude), "E", "W")}`
          : "ENTER BOTH COORDINATES"}
      </p>
    </div>
  )
}
