import type * as React from "react"

export interface TelemetryChannel {
  /** Stable key for the channel. */
  id: string
  /** Caption above the value. */
  label: string
  /** Starting value; the strip walks it deterministically while running. */
  value: number
  /** Unit suffix beside the value. */
  unit?: string
  /** Optional clamp bounds for the walk. */
  min?: number
  max?: number
  /** Decimal places. Defaults to 0. */
  decimals?: number
}

export interface TelemetryStripProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Channels shown in the strip. */
  channels?: TelemetryChannel[]
  /** Tick period in milliseconds. The interval is cleared on pause/unmount. */
  intervalMs?: number
  /** Controlled running state (ticking). */
  running?: boolean
  /** Initial running state when uncontrolled. Defaults to `true`. */
  defaultRunning?: boolean
  /** Called when the pause/resume control toggles. */
  onRunningChange?: (running: boolean) => void
  /** Called after every tick with the new values. */
  onTick?: (values: number[], tick: number) => void
}
