import type * as React from "react"

import type { MessageFeedback } from "../message-actions/message-actions"

export type { MessageFeedback }

export interface MessageActionsBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Text copied by the built-in copy action. */
  text?: string
  /** Called after the copy action runs. */
  onCopy?: () => void
  /** Show the regenerate action when set. */
  onRegenerate?: () => void
  /** Called with `good`, `bad`, or `null` when feedback toggles. */
  onFeedback?: (feedback: MessageFeedback) => void
  /** Show a reply action when set. */
  onReply?: () => void
  /**
   * Fade in when a `group/message` ancestor is hovered or focused.
   * Defaults to `true`; on touch this keeps the bar visible.
   */
  revealOnHover?: boolean
  /**
   * Shortcut: holding the bar for 500ms pins it open (and fires this).
   * Hover/focus reveal and touch visibility remain the visible equivalents;
   * Shift+F10 / ContextMenu on the focused bar do the same. Escape cancels
   * a hold in progress. The click that follows a committed hold is swallowed.
   */
  onLongPress?: () => void
}
