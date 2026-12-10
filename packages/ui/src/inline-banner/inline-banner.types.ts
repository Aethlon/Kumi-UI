import type * as React from "react"

export interface InlineBannerProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Heading line above the body copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to the tone icon (none for `default`);
   * pass `null` to suppress it, or any node to replace it.
   */
  icon?: React.ReactNode | null
  /** Small dotmatrix meta label (e.g. "DRAFT", "04") rendered as a Badge above the body. */
  badgeLabel?: string
  /** Trailing action slot, rendered before the dismiss button. */
  action?: React.ReactNode
  /** Label for the built-in action button rendered from `actionLabel`. */
  actionLabel?: string
  /** When set, the built-in action renders as a link to this href. */
  actionHref?: string
  /** Called when the built-in action button is pressed. */
  onAction?: () => void
  /** Show a keyboard-reachable dismiss button. Defaults to `false`. */
  dismissible?: boolean
  /** Accessible name for the dismiss button. */
  dismissLabel?: string
  /** Controlled visibility. When provided, it owns whether the notice renders. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to `true`. */
  defaultOpen?: boolean
  /** Called when the dismiss button is pressed. */
  onDismiss?: () => void
  /** Called with the next visibility whenever the notice is dismissed. */
  onOpenChange?: (open: boolean) => void
  /** Body copy under the title. */
  children?: React.ReactNode
}
