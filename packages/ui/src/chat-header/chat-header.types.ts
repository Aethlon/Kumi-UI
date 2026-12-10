import type * as React from "react"

export type ChatPresence = "online" | "away" | "busy" | "offline"

export interface ChatHeaderProps extends React.HTMLAttributes<HTMLElement> {
  /** Conversation title. */
  title: string
  /** Secondary line under the title. */
  subtitle?: string
  /** Presence state driving the avatar dot and meta label. */
  presence?: ChatPresence
  /** Avatar initials; derived from `title` when omitted. */
  initials?: string
  /** Custom avatar node; replaces the initials avatar. */
  avatar?: React.ReactNode
  /** Trailing actions (call, search, info, …). */
  actions?: React.ReactNode
  /** Back button handler; renders a leading button when set. */
  onBack?: () => void
  /** Accessible label for the back button. */
  backLabel?: string
}
