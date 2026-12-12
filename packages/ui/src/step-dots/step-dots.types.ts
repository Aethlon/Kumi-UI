import type * as React from "react"

export interface StepDotsStep {
  /** Stable step identity. */
  id: string
  /** Step title shown under the dot cluster. */
  label: string
  /** Optional supporting copy for the step; rendered by the caller, e.g. under the stepper. */
  description?: string
}

export interface StepDotsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Steps to render in order. Empty renders nothing. */
  steps: StepDotsStep[]
  /** Zero-based index of the current step. Clamped into range for display. */
  current: number
  /** Called with the next index when a step is activated or an arrow key moves the selection. */
  onStepChange?: (index: number) => void
}
