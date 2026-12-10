import type * as React from "react"

export interface DurationInputProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  /** Total duration in seconds. */
  value?: number
  /** Total duration in seconds. */
  defaultValue?: number
  onValueChange?: (totalSeconds: number) => void
  /** Show the seconds segment. Defaults to true. */
  showSeconds?: boolean
  disabled?: boolean
}
