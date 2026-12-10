import type * as React from "react"

export interface RangeMark {
  /** Numeric position on the scale. */
  value: number
  /** Short label rendered under the marked pip. */
  label: string
}

export interface RangeBarProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Accessible name applied to both handles, and the visible label. */
  label?: string
  /** Controlled `[lower, upper]` handle values. */
  value?: [number, number]
  /** Initial handles when uncontrolled. Defaults to `[min, max]`. */
  defaultValue?: [number, number]
  /** Fired with the new handle pair while scrubbing. */
  onValueChange?: (value: [number, number]) => void
  /** Scale minimum. Defaults to 0. */
  min?: number
  /** Scale maximum. Defaults to 100. */
  max?: number
  /** Step for both handles. Defaults to 1. */
  step?: number
  /** Annotated positions drawn as pips under the track. */
  marks?: RangeMark[]
  /** Formats a handle value for the readout. Defaults to a plain integer. */
  formatValue?: (value: number) => string
  /** Disables both handles. */
  disabled?: boolean
}
