import type * as React from "react"

export interface MicButtonPressProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "onChange" | "onResize"> {
  /** Accessible name while idle. */
  label?: string
  /** Accessible name while recording. */
  recordingLabel?: string
  disabled?: boolean
  /** Fired once when a press starts recording. */
  onPressStart?: () => void
  /** Fired on release with the recording length in whole seconds. */
  onPressEnd?: (durationSeconds: number) => void
  onRecordingChange?: (recording: boolean) => void
}
