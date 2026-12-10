import type * as React from "react"

export interface HelpPopoverLink {
  label: string
  onSelect?: () => void
}

export interface HelpPopoverProps {
  /** Popover heading. */
  title: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Quick-link rows rendered under the description; selecting one closes the popover. */
  links?: HelpPopoverLink[]
  /** Footer action label. Clicking it runs `onAction` and closes the popover. */
  actionLabel?: string
  onAction?: () => void
  /** Accessible label for the question-mark trigger. */
  triggerLabel?: string
  /** Accessible label for the dismiss (X) button. */
  dismissLabel?: string
  /** Extra content rendered between the links and the footer. */
  children?: React.ReactNode
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Panel class merged after the variant classes. */
  className?: string
}
