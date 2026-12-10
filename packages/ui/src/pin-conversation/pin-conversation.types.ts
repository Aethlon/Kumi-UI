import type * as React from "react"

export interface PinConversationProps
  extends Omit<React.HTMLAttributes<HTMLSpanElement>, "defaultValue" | "onChange"> {
  pinned?: boolean
  defaultPinned?: boolean
  onPinnedChange?: (value: boolean) => void
  /** Conversation name used in accessible labels. */
  conversationName?: string
  /** Visible text while unpinned. */
  pinLabel?: string
  /** Visible text while pinned. */
  pinnedLabel?: string
  /** Show the amber "Pinned" badge beside the button while pinned. */
  showBadge?: boolean
  children?: React.ReactNode
}
