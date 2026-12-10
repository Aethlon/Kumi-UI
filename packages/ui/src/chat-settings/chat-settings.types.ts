import type * as React from "react"

export type ChatDensity = "comfortable" | "compact"

export interface ChatSettingsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Panel title; defaults to "Chat settings". */
  title?: string
  notifications?: boolean
  defaultNotifications?: boolean
  onNotificationsChange?: (value: boolean) => void
  sound?: boolean
  defaultSound?: boolean
  onSoundChange?: (value: boolean) => void
  enterToSend?: boolean
  defaultEnterToSend?: boolean
  onEnterToSendChange?: (value: boolean) => void
  linkPreviews?: boolean
  defaultLinkPreviews?: boolean
  onLinkPreviewsChange?: (value: boolean) => void
  density?: ChatDensity
  defaultDensity?: ChatDensity
  onDensityChange?: (value: ChatDensity) => void
  children?: React.ReactNode
}
