import type * as React from "react"

export interface BottomBannerProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Leading heading, rendered inline before the body copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to the tone icon (none for `default`);
   * pass `null` to suppress it, or any node to replace it.
   */
  icon?: React.ReactNode | null
  /** Small dotmatrix meta label (e.g. "BETA", "04") rendered as a Badge. */
  badgeLabel?: string
  /** Trailing action slot. Wins over `actionLabel` when both are given. */
  action?: React.ReactNode
  /** Label for the built-in action button rendered from `actionLabel`. */
  actionLabel?: string
  /** When set, the built-in action renders as a link to this href. */
  actionHref?: string
  /** Called when the built-in action button is pressed. */
  onAction?: () => void
  /** Show a keyboard-reachable dismiss button. Defaults to `true`. */
  dismissible?: boolean
  /** Accessible name for the dismiss button. */
  dismissLabel?: string
  /** Controlled visibility. When provided, it owns whether the bar renders. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to `true`. */
  defaultOpen?: boolean
  /** Called when the dismiss button is pressed. */
  onDismiss?: () => void
  /** Called with the next visibility whenever the bar is dismissed. */
  onOpenChange?: (open: boolean) => void
  /** Body copy, rendered after the title. */
  children?: React.ReactNode
}
