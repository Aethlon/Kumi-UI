import type * as React from "react"

export type GroupChatTone =
  | "neutral"
  | "brand"
  | "emerald"
  | "amber"
  | "rose"
  | "sky"
  | "violet"

export interface GroupChatMember {
  name: string
  initials?: string
  src?: string
  tone?: GroupChatTone
}

export interface GroupChatProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Group name shown as the header title. */
  name: string
  /** Optional topic line under the name. */
  topic?: string
  /** Members for the avatar stack summary. */
  members?: GroupChatMember[]
  /** Total member count when `members` is a preview slice. */
  memberCount?: number
  /** Online count shown in the dotmatrix meta line. */
  onlineCount?: number
  /** Unread badge; hidden when 0 or omitted. */
  unreadCount?: number
  /** Maximum visible avatars before a `+N` count. */
  maxMembers?: number
  /** Renders a settings icon button when provided. */
  onSettings?: () => void
  /** Renders a members icon button when provided. */
  onMembers?: () => void
  children?: React.ReactNode
}
