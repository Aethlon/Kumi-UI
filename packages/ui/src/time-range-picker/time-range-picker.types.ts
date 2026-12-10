import type * as React from "react"

export interface TimeRangeValue {
  /** "HH:MM" 24-hour start time. */
  start: string
  /** "HH:MM" 24-hour end time. */
  end: string
}

export interface TimeRangePickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  startLabel?: string
  endLabel?: string
  value?: TimeRangeValue
  defaultValue?: TimeRangeValue
  onValueChange?: (value: TimeRangeValue) => void
  disabled?: boolean
}
