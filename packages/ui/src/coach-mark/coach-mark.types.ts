import type * as React from "react"

export interface CoachMarkProps {
  /** Callout heading. */
  title: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Dotmatrix index chip shown beside the title (e.g. "01"). */
  index?: string
  /** Primary footer action label. */
  actionLabel?: string
  onAction?: () => void
  /** Footer dismiss text button label. Renders only when provided. */
  dismissLabel?: string
  /** Accessible label for the X button. */
  closeLabel?: string
  onDismiss?: () => void
  /** Side the arrow notch sits on, pointing back at the anchored target. */
  placement?: "top" | "bottom" | "left" | "right"
  /** Extra content between the description and the footer. */
  children?: React.ReactNode
  /** Controlled visibility. When omitted, dismissing hides internally. */
  open?: boolean
  defaultOpen?: boolean
  /** Panel class merged after the variant classes. */
  className?: string
}
