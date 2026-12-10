import type * as React from "react"

export interface CountdownCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Moment the countdown reaches zero: a `Date`, epoch ms, or ISO string. */
  target: Date | number | string
  /** Card heading. Defaults to `"Countdown"`. */
  label?: string
  /** Total span in ms; when set, an elapsed progress bar is shown and Reset uses it. */
  durationMs?: number
  /** Tick cadence in milliseconds. Defaults to `1000`. */
  intervalMs?: number
  /** Controlled paused state. */
  paused?: boolean
  /** Initial paused state. Defaults to `false`. */
  defaultPaused?: boolean
  /** Called when Pause/Resume/Reset changes the paused state. */
  onPausedChange?: (paused: boolean) => void
  /** Fired once when the countdown reaches zero. */
  onComplete?: () => void
  /** Caption swapped in at zero. Defaults to `"Complete"`. */
  completeLabel?: string
  /** Show Pause/Resume and Reset controls. Defaults to `true`. */
  showControls?: boolean
}
