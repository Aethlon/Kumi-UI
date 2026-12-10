import type * as React from "react"

export interface MessageMenuProps extends Omit<React.HTMLAttributes<HTMLSpanElement>, "children"> {
  /** Accessible name for the trigger. Defaults to `Message actions menu`. */
  label?: string
  /** Text copied by the copy item. */
  copyText?: string
  /** Show the copy item when set (or when `copyText` is set). */
  onCopy?: () => void
  /** Show the reply item when set. */
  onReply?: () => void
  /** Show the edit item when set. */
  onEdit?: () => void
  /** Show the pin item when set; its label follows `pinned`. */
  onPin?: () => void
  /** Whether the message is currently pinned. */
  pinned?: boolean
  /** Show the destructive delete item when set. */
  onDelete?: () => void
  /** Menu alignment. Defaults to `end`. */
  align?: "start" | "center" | "end"
}
