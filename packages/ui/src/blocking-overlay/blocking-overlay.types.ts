import type * as React from "react"

export interface BlockingOverlayProps {
  /** Blocker heading (also the dialog label). */
  title: React.ReactNode
  /** Blocker body copy. */
  description?: React.ReactNode
  /** Primary action label. Does not dismiss by itself — the caller toggles `open`. */
  actionLabel?: string
  onAction?: () => void
  /** Secondary action label. */
  secondaryLabel?: string
  onSecondary?: () => void
  /** Render an X dismiss button (off by default: the blocker blocks). */
  dismissible?: boolean
  /** Accessible label for the X button. */
  closeLabel?: string
  onDismiss?: () => void
  open?: boolean
  /** Card class merged after the variant classes. */
  className?: string
}
