import type * as React from "react"

export type PulseCardStatus = "live" | "ok" | "warn" | "down"

export interface PulseCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Caption above the value. */
  label: string
  /** Metric value; numbers are locale-grouped. */
  value: number | string
  /** Unit suffix beside the value. */
  unit?: string
  /** Decimal places for numeric values. */
  decimals?: number
  /** Status word and dot tone. */
  status?: PulseCardStatus
  /** Supporting line under the value. */
  caption?: string
  /** Controlled pulse (breathing dot) state. */
  pulsing?: boolean
  /** Initial pulse state. Defaults to `true` unless status is `down`. */
  defaultPulsing?: boolean
  /** Called when the pulse toggle changes. */
  onPulsingChange?: (pulsing: boolean) => void
  /** Hide the pulse toggle (read-only card). */
  hideToggle?: boolean
}
