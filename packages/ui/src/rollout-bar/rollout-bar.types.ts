import type * as React from "react"

export interface RolloutBarProps extends React.HTMLAttributes<HTMLDivElement> {
  label?: string
  /** Environment badge text, e.g. "production". */
  environment?: string
  /** Rollout percentage 0-100. Controlled when the parent owns state. */
  value?: number
  defaultValue?: number
  step?: number
  min?: number
  max?: number
  disabled?: boolean
  onValueChange?: (value: number) => void
}
