import type * as React from "react"

export type UserMessageStatus = "sending" | "sent" | "delivered" | "read"

export interface UserMessageProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Sender name shown in the header. */
  author?: string
  /** Timestamp shown in dotmatrix type. */
  time?: string
  /** Avatar initials; derived from `author` when omitted. */
  initials?: string
  /** Delivery state rendered in the footer. */
  status?: UserMessageStatus
  /** Extra footer content (reactions, thread count, …). */
  meta?: React.ReactNode
  /** Message text. */
  children?: React.ReactNode
}
