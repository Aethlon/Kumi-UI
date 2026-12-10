import type * as React from "react"

export type StepNavStepState = "complete" | "current" | "upcoming" | "error" | "disabled"

export interface StepNavStep {
  id: string
  label: string
  description?: string
  /**
   * Explicit state. When omitted the state is derived from `current`:
   * earlier steps are complete, the step at `current` is current, later
   * steps are upcoming.
   */
  state?: StepNavStepState
  /** When set the step node renders as an anchor. */
  href?: string
  disabled?: boolean
}

export interface StepNavProps
  extends Omit<React.HTMLAttributes<HTMLOListElement>, "onChange"> {
  steps: StepNavStep[]
  /** Index of the current step, used when a step has no explicit state. */
  current?: number
  /**
   * Fired when a clickable step is activated. By default only complete
   * (and current) steps are clickable; upcoming steps stay inert unless
   * they carry an href.
   */
  onStepClick?: (index: number, step: StepNavStep) => void
  /** Hide labels/descriptions for a compact dots-only indicator. */
  showLabels?: boolean
}
