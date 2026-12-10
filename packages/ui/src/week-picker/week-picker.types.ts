import type * as React from "react"

export interface WeekValue {
  /** ISO week-numbering year, e.g. 2026. */
  year: number
  /** ISO week number, 1–52/53 depending on the year. */
  week: number
}

export interface WeekPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the group. */
  label?: string
  value?: WeekValue
  defaultValue?: WeekValue
  onValueChange?: (value: WeekValue) => void
  /** First year offered in the year select. Defaults to five years back. */
  minYear?: number
  /** Last year offered in the year select. Defaults to five years ahead. */
  maxYear?: number
  disabled?: boolean
}
