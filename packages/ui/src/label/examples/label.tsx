import * as React from "react"

import { Input } from "@kumi/ui/input"
import { Label } from "@kumi/ui/label"

const STEPS = [
  { value: "AETH.GRID/02", disabled: false, word: "enabled" },
  { value: "AETH.GRID/07", disabled: false, word: "enabled" },
  { value: "AETH.GRID/07", disabled: true, word: "disabled" },
]

export default function LabelDemo() {
  const [step, setStep] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)
  const [value, setValue] = React.useState(STEPS[0].value)
  const current = STEPS[step]

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setValue(STEPS[next].value)
        return next
      })
    }, 2600)
    return () => window.clearInterval(id)
  }, [handed, paused])

  return (
    <div
      className="grid max-w-sm gap-2"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
    >
      <div className="group grid gap-2" data-disabled={current.disabled || undefined}>
        <Label htmlFor="demo-label">Grid address</Label>
        <Input
          id="demo-label"
          className="peer"
          placeholder="AETH.GRID/02"
          value={handed ? value : current.value}
          disabled={current.disabled}
          onChange={(event) => {
            setHanded(true)
            setValue(event.target.value)
          }}
        />
      </div>
      <p aria-live="polite" className="flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
        <span
          aria-hidden
          className={
            "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none " +
            (current.disabled ? "bg-rx-amber" : "bg-rx-emerald")
          }
        />
        {handed ? "editing" : current.word}
      </p>
    </div>
  )
}
