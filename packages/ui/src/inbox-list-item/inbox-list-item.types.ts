import type * as React from "react"

export interface InboxListItemProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "title" | "onClick"> {
  /** Person / channel name shown in the title row. */
  title?: string
  /** One-line preview. Takes precedence over `children`. */
  preview?: React.ReactNode
  /** Dotmatrix timestamp, e.g. "08:43" or "Tue". */
  time?: string
  avatarLabel?: string
  avatarSrc?: string
  avatarAlt?: string
  /** Sender prefix inside the preview, e.g. "Mira:". */
  previewSender?: string
  unreadCount?: number
  hasUnread?: boolean
  selected?: boolean
  disabled?: boolean
  onSelect?: () => void
  onClick?: React.MouseEventHandler<HTMLElement>
  pinned?: boolean
  /** Small kind label, e.g. "Mention". */
  kindLabel?: string
  children?: React.ReactNode
}
