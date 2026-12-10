import type * as React from "react"

export type MessagePreviewReadState = "sent" | "delivered" | "read"

export interface MessagePreviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onClick"> {
  sender?: string
  preview?: React.ReactNode
  /** Dotmatrix timestamp. */
  time?: string
  avatarLabel?: string
  readState?: MessagePreviewReadState
  hasAttachment?: boolean
  unreadCount?: number
  onSelect?: () => void
  onClick?: React.MouseEventHandler<HTMLElement>
  children?: React.ReactNode
}
