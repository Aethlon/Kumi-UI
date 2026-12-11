import * as React from "react"

import { At } from "@phosphor-icons/react"

import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { InputPrefix } from "@kumi/ui/input-prefix"

type Stage = { mode: "handle" | "amount"; value: string }

const STAGES: Stage[] = [
  { mode: "handle", value: "ada" },
  { mode: "amount", value: "1200" },
  { mode: "handle", value: "grace" },
  { mode: "amount", value: "2400" },
]

/* Living preview: a calm autoplay of the primary state change (the
   prefix mode and its value cycle). It pauses on hover/focus, hands
   over permanently on the first interaction, and stays static under
   prefers-reduced-motion. */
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

export function InputPrefixExample() {
  const [stage, setStage] = React.useState<Stage>(STAGES[0])
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setStage(STAGES[stageRef.current])
  })

  const { mode, value } = stage
  const parsed = Number.parseFloat(value.replace(/[^0-9.]/g, ""))
  const total = mode === "amount" && Number.isFinite(parsed) ? parsed * 1.2 : null

  return (
    <div {...loop} className="grid w-full max-w-sm gap-3">
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="input-prefix-value" required>
          {mode === "handle" ? "Handle" : "Budget"}
        </FieldLabel>
        <InputPrefix
          size={mode === "amount" ? "lg" : "default"}
          prefix={
            <span key={mode} className="s02-pop-in inline-flex items-center gap-1.5">
              {mode === "handle" ? (
                <At size={16} weight="light" aria-hidden="true" />
              ) : (
                <span className="font-dotmatrix">USD</span>
              )}
            </span>
          }
        >
          <Input
            id="input-prefix-value"
            value={value}
            inputMode={mode === "amount" ? "decimal" : undefined}
            placeholder={mode === "handle" ? "ada" : "1200"}
            onChange={(event) => setStage((current) => ({ ...current, value: event.target.value }))}
          />
        </InputPrefix>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {total !== null ? `WITH FEES: $${total.toFixed(2)}` : `${mode.toUpperCase()} · ${value.length} CHARS`}
        </p>
      </div>
    </div>
  )
}

export default InputPrefixExample
