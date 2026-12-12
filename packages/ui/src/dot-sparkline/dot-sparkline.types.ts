import type * as React from "react"

export type DotSparklineTone = "brand" | "emerald" | "sky" | "rose"

export interface DotSparklineProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Values to plot, one dotted column per value. Empty renders nothing. */
  data: number[]
  /** Title shown above the chart and included in the chart's accessible name. */
  label?: string
  /** Maximum number of dot rows in each column. Defaults to 5. */
  rows?: number
  /** Fill tone for every column except the last. Defaults to `"brand"`. */
  tone?: DotSparklineTone
  /** Show min / avg / max captions in dotmatrix under the axis. Defaults to `true`. */
  showStats?: boolean
  /** Formats a value for the stats captions and accessible summary. */
  formatValue?: (value: number) => string
}
