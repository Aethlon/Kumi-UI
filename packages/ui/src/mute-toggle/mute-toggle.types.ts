import type * as React from "react"

/** How long a conversation stays muted. */
export type MuteDuration = "15m" | "1h" | "8h" | "24h" | "always"

export interface MuteToggleProps
  extends Omit<
    React.HTMLAttributes<HTMLSpanElement>,
    "defaultValue" | "onChange" | "onDurationChange"
  > {
  muted?: boolean
  defaultMuted?: boolean
  onMutedChange?: (value: boolean) => void
  duration?: MuteDuration
  defaultDuration?: MuteDuration
  onDurationChange?: (value: MuteDuration) => void
  /** Conversation name used in accessible labels, for example "Design crit". */
  label?: string
  /** Visible text for the mute button. */
  muteLabel?: string
  /** Visible text for the unmute button. */
  unmuteLabel?: string
  children?: React.ReactNode
}
