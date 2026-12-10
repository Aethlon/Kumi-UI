import type * as React from "react"

export interface NoteProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  /** Optional heading line above the body copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to the info icon; pass `null` to suppress it,
   * or any node (phosphor light icon) to replace it.
   */
  icon?: React.ReactNode
  /** Show a keyboard-reachable dismiss button that hides the note. */
  dismissible?: boolean
  /** Called after the note is dismissed, before it unmounts visually. */
  onDismiss?: () => void
  /** Body copy. */
  children?: React.ReactNode
}
