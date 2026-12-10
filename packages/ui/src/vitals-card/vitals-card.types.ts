import type * as React from "react"

export interface VitalsCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Card heading. Defaults to `"Vitals"`. */
  label?: string
  /** Starting heart rate in bpm. Walks while running. */
  bpm?: number
  /** Blood oxygen saturation, percent. */
  spo2?: number
  /** Temperature, degrees. When omitted the cell is hidden. */
  temp?: number
  /** Tick period in milliseconds when live. Cleared on pause/unmount. */
  intervalMs?: number
  /** Controlled running state. */
  running?: boolean
  /** Initial running state. Defaults to `true`. */
  defaultRunning?: boolean
  /** Called when the pause/resume control toggles. */
  onRunningChange?: (running: boolean) => void
}
