import type * as React from "react"

export interface QuotedMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Author of the quoted message. */
  quotedAuthor?: string
  /** Quoted text shown in the quote block. */
  quotedText?: React.ReactNode
  /** Dotmatrix time of the quoted message. */
  quotedTime?: string
  /** Reply body. Takes precedence over `message`. */
  message?: React.ReactNode
  sender?: string
  time?: string
  avatarLabel?: string
  align?: "start" | "end"
  /** When set, a jump button is rendered below the bubble. */
  onJump?: () => void
  jumpLabel?: string
  children?: React.ReactNode
}
