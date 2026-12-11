import * as React from "react"

import { MaskedInput } from "@kumi/ui/masked-input"

const STEPS = ["", "12/31/2026", "01/15/2027"]

function MaskedInputExample() {
  const [, setStep] = React.useState(0)
  const [expiry, setExpiry] = React.useState(STEPS[0])
  const [raw, setRaw] = React.useState("")
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setExpiry(STEPS[next])
        setRaw(STEPS[next].replace(/\D/g, ""))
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
      <MaskedInput
        label="Expiry date"
        mask="##/##/####"
        hint="Type digits only — separators are added for you"
        value={expiry}
        onValueChange={(formatted, unmasked) => {
          setHanded(true)
          setExpiry(formatted)
          setRaw(unmasked)
        }}
      />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {"value=" + (expiry || "—") + " · raw=" + (raw || "—")}
      </p>
    </div>
  )
}

export { MaskedInputExample }
export default MaskedInputExample
