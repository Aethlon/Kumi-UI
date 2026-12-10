import type * as React from "react"

export interface ScrollToBottomButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Whether the button is shown. Defaults to `true`. */
  visible?: boolean
  /** Unread messages waiting below the fold; shown as a badge when above zero. */
  unreadCount?: number
  /** Accessible label base; the unread count is appended when present. */
  label?: string
  /** Fired on click — scroll the thread to the latest message. */
  onScrollToBottom?: () => void
  children?: React.ReactNode
}
