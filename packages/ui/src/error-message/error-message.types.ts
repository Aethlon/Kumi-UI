import type * as React from "react"

export interface ErrorMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Error copy when children are not supplied. */
  message?: React.ReactNode
  /** Short heading shown above the message, e.g. "Couldn't send". */
  title?: string
  /** Sender name shown in the header row. */
  sender?: string
  /** Dotmatrix timestamp, e.g. "08:43". */
  time?: string
  /** Two-letter initials for the avatar fallback. */
  avatarLabel?: string
  /** Alignment of the bubble inside a message row. */
  align?: "start" | "end"
  /** Retry handler. When omitted, no retry action is rendered. */
  onRetry?: () => void
  /** Label for the retry action. */
  retryLabel?: string
  /** Message body. Takes precedence over `message`. */
  children?: React.ReactNode
}
