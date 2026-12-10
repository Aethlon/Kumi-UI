import type * as React from "react"

export interface PulseGraphProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue"> {
  title?: string
  /** Signal values 0-1 (values outside clamp). Defaults to an ECG-like pattern. */
  data?: number[]
  /** Beats-per-minute readout. Default 72. */
  bpm?: number
  /** Controlled running/animation state. */
  running?: boolean
  /** Initial running state when uncontrolled. Default true. */
  defaultRunning?: boolean
  /** Called when the built-in run/pause toggle changes state. */
  onRunningChange?: (running: boolean) => void
  /** Allow the traveling animation. Default true; always off under reduced motion. */
  animated?: boolean
  /** Show the built-in run/pause button. Default true. */
  showToggle?: boolean
  children?: React.ReactNode
}
