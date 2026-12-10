import type * as React from "react"

export type RunControlsBarState = "running" | "paused" | "stopped" | "done"

export interface RunControlsBarProps extends Omit<React.HTMLAttributes<HTMLElement>, "onChange"> {
  /** Run this bar controls, shown as dotmatrix telemetry. */
  runId?: string
  title?: string
  subtitle?: string
  initialState?: RunControlsBarState
  disabled?: boolean
  onPause?: () => void
  onResume?: () => void
  onStop?: () => void
  onRestart?: () => void
  onStateChange?: (state: RunControlsBarState) => void
}
