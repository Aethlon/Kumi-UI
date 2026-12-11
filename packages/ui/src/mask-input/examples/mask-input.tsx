import * as React from "react"

import { Field } from "@kumi/ui/field"
import { MaskInput } from "@kumi/ui/mask-input"

const STEPS = ["0138", "013842", "01384207"]

export default function MaskInputDemo() {
  const [, setStep] = React.useState(0)
  const [value, setValue] = React.useState(STEPS[0])
  const [paused, setPaused] = React.useState(false)
  const [handed, setHanded] = React.useState(false)

  React.useEffect(() => {
    if (handed || paused) return
    if (typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const id = window.setInterval(() => {
      setStep((s) => {
        const next = (s + 1) % STEPS.length
        setValue(STEPS[next])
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
      <Field label="Run access code">
        <MaskInput
          mask="####-####"
          value={value}
          onValueChange={(next) => {
            setHanded(true)
            setValue(next.replace(/\D/g, ""))
          }}
        />
      </Field>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {value ? `${value.length}/8 digits entered` : "no digits yet"}
      </p>
    </div>
  )
}
