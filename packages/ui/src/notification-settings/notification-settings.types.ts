import type * as React from "react"

/** How much of a conversation reaches the user. */
export type NotificationLevel = "all" | "mentions" | "none"

export interface NotificationSettingsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Panel title; defaults to "Notifications". */
  title?: string
  level?: NotificationLevel
  defaultLevel?: NotificationLevel
  onLevelChange?: (value: NotificationLevel) => void
  sound?: boolean
  defaultSound?: boolean
  onSoundChange?: (value: boolean) => void
  previews?: boolean
  defaultPreviews?: boolean
  onPreviewsChange?: (value: boolean) => void
  badgeCounts?: boolean
  defaultBadgeCounts?: boolean
  onBadgeCountsChange?: (value: boolean) => void
  desktop?: boolean
  defaultDesktop?: boolean
  onDesktopChange?: (value: boolean) => void
  children?: React.ReactNode
}
