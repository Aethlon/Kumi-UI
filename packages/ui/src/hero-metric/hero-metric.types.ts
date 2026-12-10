import type * as React from "react"

export interface HeroMetricProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Caption above the value. */
  label: string
  /** Headline value; numbers are locale-grouped. */
  value: number | string
  /** Unit suffix beside the value. */
  unit?: string
  /** Decimal places for numeric values. */
  decimals?: number
  /** Series drawn with the shared `Sparkline`. Omit or empty to hide it. */
  data?: number[]
  /** Accessible name for the sparkline. */
  sparklineLabel?: string
  /** Signed delta printed beside the value; sign picks icon and tone. */
  delta?: number
  /** Delta unit. Defaults to `"%"`. */
  deltaUnit?: string
  /** Supporting line under the sparkline. */
  caption?: string
  /** Footer content rendered under the caption. */
  children?: React.ReactNode
}
