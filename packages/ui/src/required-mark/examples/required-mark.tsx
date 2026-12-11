import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { RequiredMark } from "@kumi/ui/required-mark"

/* Living preview: a calm autoplay of the primary state change (required on /
   off). It pauses on hover/focus, hands over permanently on the first user
   interaction, and stays static under prefers-reduced-motion. */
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
    "data-autoplay": handedOver
      ? "handed-over"
      : reduceMotion
        ? "static"
        : paused
          ? "paused"
          : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
    onPointerDown: () => setHandedOver(true),
    onKeyDown: () => setHandedOver(true),
  }
}

export function RequiredMarkExample() {
  const [required, setRequired] = React.useState(true)
  const [value, setValue] = React.useState("")
  const loop = useLivingLoop(() => setRequired((current) => !current))

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="required-mark-email" required={required}>
          Email address
        </FieldLabel>
        <Input
          id="required-mark-email"
          type="email"
          value={value}
          aria-required={required}
          placeholder="you@example.com"
          onChange={(event) => setValue(event.target.value)}
        />
        <p className="font-dotmatrix text-xs text-muted-foreground" aria-live="polite">
          aria-required={String(required)} · value={value.length} chars
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-normal text-muted-foreground">Standalone:</span>
        <span className="text-sm font-normal text-foreground">
          Work email <RequiredMark />
        </span>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setRequired((current) => !current)}
        >
          {required ? "Make optional" : "Make required"}
        </Button>
      </div>
    </div>
  )
}

export default RequiredMarkExample
