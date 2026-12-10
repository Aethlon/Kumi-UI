import type * as React from "react"

export interface ColorSwatchOption {
  value: string
  label: string
  /** Semantic token utility, e.g. "bg-brand" or "bg-rx-emerald". */
  className: string
}

export interface ColorSwatchPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  swatches?: ColorSwatchOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
}
