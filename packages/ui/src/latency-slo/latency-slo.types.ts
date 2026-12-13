import type * as React from "react"

export interface LatencySloProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Header label. Defaults to `"Latency, p95"`. */
  label?: string
  /** Headline p95 value (the big readout). */
  value: number
  /** Unit suffix for every readout. Defaults to `"ms"`. */
  unit?: string
  /** SLO threshold. The dashed line sits at this value and p95 segments above it render in rose. */
  sloMs: number
  /** Headline p50 value, restated in the caption. */
  p50: number
  /** Periods over the SLO, restated in the caption. */
  breaches: number
  /** Total periods in the window. Defaults to the series length. */
  periods?: number
  /** p95 series, oldest first, drawn as a stepped line. */
  seriesP95: number[]
  /** p50 series, oldest first, drawn as a stepped line under the p95. */
  seriesP50: number[]
  /** Format a millisecond value for the headline, SLO readouts, caption and tooltip. Defaults to rounded integers. */
  formatMs?: (n: number) => string
}
