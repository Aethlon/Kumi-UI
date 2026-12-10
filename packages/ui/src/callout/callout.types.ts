import type * as React from "react"

export interface CalloutProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Optional heading line above the body copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to the tone icon (none for `default`);
   * pass `null` to suppress it, or any node to replace it.
   */
  icon?: React.ReactNode
  /** Trailing action slot, rendered before the dismiss button. */
  action?: React.ReactNode
  /** Show a keyboard-reachable dismiss button that hides the callout. */
  dismissible?: boolean
  /** Called after the callout is dismissed, before it unmounts visually. */
  onDismiss?: () => void
  /** Body copy. */
  children?: React.ReactNode
}
