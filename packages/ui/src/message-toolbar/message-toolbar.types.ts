import type * as React from "react"

export interface MessageToolbarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Dotmatrix label pinned at the start of the toolbar. */
  label?: string
  /** Text copied by the copy action when `onCopy` fires. */
  copyText?: string
  /** Show the reply action when set. */
  onReply?: () => void
  /** Show the copy action when set. */
  onCopy?: () => void
  /** Show the react action when set. */
  onReact?: () => void
  /** Show the forward action when set. */
  onForward?: () => void
  /** Extra actions rendered after the built-in ones. */
  children?: React.ReactNode
}
