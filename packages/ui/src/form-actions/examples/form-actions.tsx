import * as React from "react"

import { Button } from "@kumi/ui/button"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormActions } from "@kumi/ui/form-actions"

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
  { name: "", email: "", saved: false },
  { name: "Ada Lovelace", email: "", saved: false },
  { name: "Ada Lovelace", email: "ada@example.com", saved: false },
  { name: "Ada Lovelace", email: "ada@example.com", saved: true },
] as const

export function FormActionsExample() {
  const [stage, setStage] = React.useState(0)
  const [values, setValues] = React.useState({ name: "", email: "" })
  const [saved, setSaved] = React.useState(false)
  const loop = useLivingLoop(() => {
    const next = (stage + 1) % PRESETS.length
    setStage(next)
    setValues({ name: PRESETS[next].name, email: PRESETS[next].email })
    setSaved(PRESETS[next].saved)
  })

  const filled = [values.name, values.email].filter((value) => value.trim().length > 0).length
  const remaining = 2 - filled

  return (
    <form
      {...loop}
      className="grid w-full max-w-md gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        setSaved(filled === 2)
      }}
    >
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-actions-name" required>
          Name
        </FieldLabel>
        <Input
          id="form-actions-name"
          value={values.name}
          onChange={(event) => {
            setValues((v) => ({ ...v, name: event.target.value }))
            setSaved(false)
          }}
        />
      </div>
      <div className="grid gap-1.5">
        <FieldLabel htmlFor="form-actions-email" required>
          Email
        </FieldLabel>
        <Input
          id="form-actions-email"
          type="email"
          value={values.email}
          onChange={(event) => {
            setValues((v) => ({ ...v, email: event.target.value }))
            setSaved(false)
          }}
        />
      </div>
      <FormActions
        align="between"
        status={
          saved ? (
            <span key="saved" className="s02-pop-in inline-block text-rx-emerald">
              Saved.
            </span>
          ) : (
            <span key={`${remaining}-remaining`} className="s02-pop-in inline-block font-dotmatrix text-xs">
              {remaining === 0 ? "READY" : `${remaining} FIELD${remaining === 1 ? "" : "S"} REMAINING`}
            </span>
          )
        }
      >
        <Button
          type="button"
          variant="ghost"
          onClick={() => {
            setValues({ name: "", email: "" })
            setSaved(false)
          }}
        >
          Cancel
        </Button>
        <Button type="submit" disabled={filled < 2}>
          Save changes
        </Button>
      </FormActions>
    </form>
  )
}

export default FormActionsExample
