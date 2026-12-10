import type * as React from "react"

export interface LoadingFrameProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Dotmatrix eyebrow label above the heading. */
  label?: React.ReactNode
  /** Heading text. Pass `null` to omit the heading. */
  title?: React.ReactNode
  /** Body copy. Falls back to `children` when omitted. */
  description?: React.ReactNode
  /** Custom action node. Takes precedence over `onAction` / `actionLabel`. */
  action?: React.ReactNode
  /** Click handler for the built-in action button (the Empty/Button primitive). */
  onAction?: React.MouseEventHandler<HTMLButtonElement>
  /** Text for the built-in action button. */
  actionLabel?: React.ReactNode
  /** Leading glyph. Defaults per frame; pass `null` to suppress it. */
  icon?: React.ReactNode
  /** Body copy, rendered under the heading when `description` is omitted. */
  children?: React.ReactNode
}
