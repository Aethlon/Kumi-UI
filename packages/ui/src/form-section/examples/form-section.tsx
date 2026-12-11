import * as React from "react"

import { Badge } from "@kumi/ui/badge"
import { FieldLabel } from "@kumi/ui/field-label"
import { Input } from "@kumi/ui/input"

import { FormSection } from "@kumi/ui/form-section"

const STAGES = [
  { company: "", role: "" },
  { company: "Acme Studio", role: "" },
  { company: "Acme Studio", role: "Producer" },
]

/* Living preview: a calm autoplay of the primary state change (the
   section fills in and its meta badge flips to COMPLETE). It pauses
   on hover/focus, hands over permanently on the first interaction,
   and stays static under prefers-reduced-motion. */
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

export function FormSectionExample() {
  const [company, setCompany] = React.useState("")
  const [role, setRole] = React.useState("")
  const stageRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    stageRef.current = (stageRef.current + 1) % STAGES.length
    setCompany(STAGES[stageRef.current].company)
    setRole(STAGES[stageRef.current].role)
  })

  const complete = company.trim().length > 0 && role.trim().length > 0

  return (
    <div {...loop} className="grid w-full max-w-xl gap-4">
      <FormSection
        collapsible
        title="Work details"
        description="Shown on invoices and team invites."
        meta={
          <Badge key={complete ? "complete" : "in-progress"} variant={complete ? "default" : "outline"} className="s02-pop-in">
            <span className="font-dotmatrix">{complete ? "COMPLETE" : "IN PROGRESS"}</span>
          </Badge>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="grid gap-1.5">
            <FieldLabel htmlFor="form-section-company" required>
              Company
            </FieldLabel>
            <Input
              id="form-section-company"
              value={company}
              aria-required
              onChange={(event) => setCompany(event.target.value)}
            />
          </div>
          <div className="grid gap-1.5">
            <FieldLabel htmlFor="form-section-role" required>
              Your role
            </FieldLabel>
            <Input
              id="form-section-role"
              value={role}
              aria-required
              onChange={(event) => setRole(event.target.value)}
            />
          </div>
        </div>
        <p aria-live="polite" className="mt-3 font-dotmatrix text-xs text-muted-foreground">
          {company.trim() ? "1" : "0"} + {role.trim() ? "1" : "0"} / 2 fields
        </p>
      </FormSection>
    </div>
  )
}

export default FormSectionExample
