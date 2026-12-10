import type * as React from "react"

export interface QuarterValue {
  year: number
  /** 1–4 */
  quarter: 1 | 2 | 3 | 4
}

export interface QuarterPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  value?: QuarterValue
  defaultValue?: QuarterValue
  onValueChange?: (value: QuarterValue) => void
  minYear?: number
  maxYear?: number
  disabled?: boolean
}
