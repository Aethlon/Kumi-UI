import * as React from "react"

import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormRow } from "@kumi/ui/form-row"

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
  { columns: "two", first: "", last: "", city: "" },
  { columns: "two", first: "Ada", last: "", city: "" },
  { columns: "three", first: "Ada", last: "Lovelace", city: "London" },
] as const

export function FormRowExample() {
  const [stage, setStage] = React.useState(0)
  const [columns, setColumns] = React.useState<"two" | "three">("two")
  const [values, setValues] = React.useState({ first: "", last: "", city: "" })
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setColumns(PRESETS[next].columns)
    setValues({ first: PRESETS[next].first, last: PRESETS[next].last, city: PRESETS[next].city })
  })

  const filled = [values.first, values.last, values.city].filter(Boolean).length

  return (
    <div {...loop} className="grid w-full max-w-2xl gap-3">
      <FormRow columns={columns}>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="form-row-first" required>
            First name
          </FieldLabel>
          <Input
            id="form-row-first"
            value={values.first}
            onChange={(event) => setValues((v) => ({ ...v, first: event.target.value }))}
          />
        </div>
        <div className="grid gap-1.5">
          <FieldLabel htmlFor="form-row-last" required>
            Last name
          </FieldLabel>
          <Input
            id="form-row-last"
            value={values.last}
            onChange={(event) => setValues((v) => ({ ...v, last: event.target.value }))}
          />
        </div>
        {columns === "three" ? (
          <div className="s02-pop-in grid gap-1.5">
            <FieldLabel htmlFor="form-row-city" optional>
              City
            </FieldLabel>
            <Input
              id="form-row-city"
              value={values.city}
              onChange={(event) => setValues((v) => ({ ...v, city: event.target.value }))}
            />
          </div>
        ) : null}
      </FormRow>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {columns} columns · {filled}/3 filled
      </p>
    </div>
  )
}

export default FormRowExample
