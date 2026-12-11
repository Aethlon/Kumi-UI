import * as React from "react"

import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FieldError } from "@kumi/ui/field-error"

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and stays
   static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step
  const reduceMotion =
    typeof window !== "undefined" &&
    !!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches

  React.useEffect(() => {
    if (paused || handedOver || reduceMotion) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, reduceMotion, intervalMs])

  return {
    "data-autoplay": handedOver ? "handed-over" : reduceMotion ? "static" : paused ? "paused" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

const PRESETS = [
  { value: "", touched: false },
  { value: "ada", touched: true },
  { value: "ada@example.com", touched: true },
  { value: "", touched: true },
] as const

export function FieldErrorExample() {
  const [stage, setStage] = React.useState(0)
  const [value, setValue] = React.useState<string>(PRESETS[0].value)
  const [touched, setTouched] = React.useState<boolean>(PRESETS[0].touched)
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setValue(PRESETS[next].value)
    setTouched(PRESETS[next].touched)
  })

  const error =
    touched && value.length > 0 && !value.includes("@")
      ? "Enter a valid email address (it needs an @)."
      : touched && value.length === 0
        ? "Email is required."
        : null

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="field-error-email" required>
          Email address
        </FieldLabel>
        <Input
          id="field-error-email"
          type="email"
          value={value}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? "field-error-email-error" : undefined}
          placeholder="you@example.com"
          onChange={(event) => setValue(event.target.value)}
          onBlur={() => setTouched(true)}
        />
        <FieldError id={error ? "field-error-email-error" : undefined}>{error}</FieldError>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        aria-invalid={error ? "true" : "-"} · {error ? "error shown" : "no error"}
      </p>
    </div>
  )
}

export default FieldErrorExample
