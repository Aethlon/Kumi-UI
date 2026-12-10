import type * as React from "react"

export type ConversationVisibility = "public" | "private"
export type MessageRetention = "forever" | "30days" | "7days"

export interface ConversationSettingsProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onChange"> {
  /** Panel title; defaults to "Conversation settings". */
  title?: string
  pinned?: boolean
  defaultPinned?: boolean
  onPinnedChange?: (value: boolean) => void
  starred?: boolean
  defaultStarred?: boolean
  onStarredChange?: (value: boolean) => void
  muted?: boolean
  defaultMuted?: boolean
  onMutedChange?: (value: boolean) => void
  archived?: boolean
  defaultArchived?: boolean
  onArchivedChange?: (value: boolean) => void
  visibility?: ConversationVisibility
  defaultVisibility?: ConversationVisibility
  onVisibilityChange?: (value: ConversationVisibility) => void
  retention?: MessageRetention
  defaultRetention?: MessageRetention
  onRetentionChange?: (value: MessageRetention) => void
  children?: React.ReactNode
}
