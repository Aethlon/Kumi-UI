import type * as React from "react"

export interface ConversationPreviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onClick"> {
  title?: string
  preview?: React.ReactNode
  /** Dotmatrix timestamp. */
  time?: string
  lastSender?: string
  participantCount?: number
  avatarLabel?: string
  avatarSrc?: string
  unreadCount?: number
  onSelect?: () => void
  onClick?: React.MouseEventHandler<HTMLElement>
  children?: React.ReactNode
}
