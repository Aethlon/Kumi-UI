import type * as React from "react"

export interface RatingHeartsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  /** 1..max, or 0 for unrated. */
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** Number of hearts. Defaults to 5. */
  max?: number
  /** Clicking the current value again clears it to 0. Defaults to false. */
  allowClear?: boolean
  disabled?: boolean
}
