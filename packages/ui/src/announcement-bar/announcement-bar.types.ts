import type * as React from "react"

export interface AnnouncementBarProps extends Omit<React.ComponentProps<"div">, "title"> {
  /** Optional lead-in rendered before the announcement copy. */
  title?: React.ReactNode
  /**
   * Leading glyph. Defaults to a megaphone for `default`/`brand` and the
   * tone glyph otherwise; pass `null` to suppress it, or any node to replace it.
   */
  icon?: React.ReactNode | null
  /** Small dotmatrix meta label (e.g. "NEW", "44.0") rendered as a Badge. */
  badgeLabel?: string
  /** Custom link slot. Wins over `linkLabel` when both are given. */
  link?: React.ReactNode
  /** Label for the built-in announcement link. */
  linkLabel?: string
  /** Href for the built-in link. Defaults to `"#"`. */
  linkHref?: string
  /** Called when the built-in link is pressed. */
  onLinkPress?: () => void
  /** Show a keyboard-reachable dismiss button. Defaults to `true`. */
  dismissible?: boolean
  /** Accessible name for the dismiss button. */
  dismissLabel?: string
  /** Controlled visibility. When provided, it owns whether the strip renders. */
  open?: boolean
  /** Initial visibility for uncontrolled use. Defaults to `true`. */
  defaultOpen?: boolean
  /** Called when the dismiss button is pressed. */
  onDismiss?: () => void
  /** Called with the next visibility whenever the strip is dismissed. */
  onOpenChange?: (open: boolean) => void
  /** Announcement copy. */
  children?: React.ReactNode
}
