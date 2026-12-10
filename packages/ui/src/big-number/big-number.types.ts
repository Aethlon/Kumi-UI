import type * as React from "react"

export interface BigNumberProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The headline value. Numbers are grouped; strings render as given. */
  value: number | string
  /** Small caption above the value. */
  label?: string
  /** Unit suffix rendered beside the value, e.g. `"ms"` or `"%"`. */
  unit?: string
  /** Decimal places for numeric values. Defaults to inferred precision. */
  decimals?: number
  /** Signed delta shown as a trend pill; sign chooses icon and tone. */
  delta?: number
  /** Delta unit, rendered after the number. Defaults to `"%"`. */
  deltaUnit?: string
  /** Caption under the value (period, comparison basis…). */
  caption?: string
  /** Force the delta tone; defaults to the delta sign. */
  tone?: "positive" | "negative" | "neutral"
}
