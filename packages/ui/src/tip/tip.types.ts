import type * as React from "react"

export interface TipProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional heading line above the tip copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to a light-bulb phosphor icon in brand color;
   * pass `null` to suppress it, or any node to replace it.
   */
  icon?: React.ReactNode
  /** Trailing slot (for example a small ghost button) pinned to the right. */
  action?: React.ReactNode
  /** Show a keyboard-reachable dismiss button that hides the tip. */
  dismissible?: boolean
  /** Called after the tip is dismissed. */
  onDismiss?: () => void
  /** Body copy. */
  children?: React.ReactNode
}
