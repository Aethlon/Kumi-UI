import * as React from "react"

import { MonthPicker } from "@kumi/ui/month-picker"

const MONTHS = ["2026-12", "2027-03", "2027-06"]

export default function MonthPickerDemo() {
  const [, setStep] = React.useState(0)
  const [value, setValue] = React.useState<string | null>(MONTHS[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % MONTHS.length
        setValue(MONTHS[next])
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="grid w-full max-w-sm gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <MonthPicker
        label="Billing month"
        hint="Step years with the arrows."
        value={value}
        onValueChange={(next) => {
          setHanded(true)
          setValue(next)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        VALUE {value ?? "—"} · {value ? "set" : "unset"}
      </p>
    </div>
  )
}
