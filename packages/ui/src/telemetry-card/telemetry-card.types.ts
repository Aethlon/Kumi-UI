import type * as React from "react"

export interface TelemetryCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Caption above the value. */
  label: string
  /** Starting value; walks deterministically while running. */
  value?: number
  /** Unit suffix beside the value. */
  unit?: string
  /** Decimal places. Defaults to 0. */
  decimals?: number
  /** Meter bounds. Defaults to 0–100. */
  min?: number
  max?: number
  /** Value at or above which the status reads `Warning`. */
  warnAt?: number
  /** Tick period in milliseconds. Cleared on pause/unmount. */
  intervalMs?: number
  /** Controlled running state. */
  running?: boolean
  /** Initial running state. Defaults to `true`. */
  defaultRunning?: boolean
  /** Called when the pause/resume control toggles. */
  onRunningChange?: (running: boolean) => void
  /** Called after every tick. */
  onTick?: (value: number, tick: number) => void
}
