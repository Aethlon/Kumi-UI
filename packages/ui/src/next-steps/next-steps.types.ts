import type * as React from "react"

export interface NextStep {
  /** Stable key for completion state. */
  id: string
  /** Step label. */
  label: string
  /** Optional supporting line. */
  detail?: React.ReactNode
  /** Dotmatrix meta, e.g. owner or duration. */
  meta?: React.ReactNode
}

export interface NextStepsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title" | "onToggle"> {
  /** Ordered steps; rendered numbered in array order. */
  steps: NextStep[]
  /** Panel heading. */
  title?: React.ReactNode
  /** Secondary line under the heading. */
  subtitle?: React.ReactNode
  /** Empty-state copy when `steps` is empty. */
  emptyLabel?: React.ReactNode
  /** Controlled completed step ids. */
  completedIds?: string[]
  /** Initial completed step ids when uncontrolled. */
  defaultCompletedIds?: string[]
  /** Show the cumulative progress bar. Defaults to true. */
  showProgress?: boolean
  /** Fired on every toggle with the step, its next state, and all completed ids. */
  onToggle?: (
    step: NextStep,
    completed: boolean,
    completedIds: string[],
  ) => void
}
