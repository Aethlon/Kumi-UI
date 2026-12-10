import type * as React from "react"

export interface MeasurementInputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size" | "type"> {
  label?: string
  hint?: string
  error?: string
  /** Units offered in the suffix select. Default `["mm", "cm", "m", "in", "ft"]`. */
  units?: readonly string[]
  /** Controlled unit. Pair with `onUnitChange`. */
  unit?: string
  /** Initial unit when uncontrolled. Defaults to the first entry in `units`. */
  defaultUnit?: string
  onUnitChange?: (unit: string) => void
  /** Called with the numeric string and active unit on every value or unit change. */
  onValueChange?: (value: string, unit: string) => void
  /** Accessible name for the unit select. */
  unitLabel?: string
  controlClassName?: string
  inputClassName?: string
  selectClassName?: string
}
