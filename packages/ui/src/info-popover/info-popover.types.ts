import type * as React from "react"

export interface InfoPopoverProps {
  /** Popover heading. */
  title: React.ReactNode
  /** Supporting copy under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry footer (e.g. version and timestamp). */
  meta?: React.ReactNode
  /** Footer action label. Clicking it runs `onAction` and closes the popover. */
  actionLabel?: string
  onAction?: () => void
  /** Accessible label for the info trigger. */
  triggerLabel?: string
  /** Accessible label for the dismiss (X) button. */
  dismissLabel?: string
  /** Extra content rendered between the description and the footer. */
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
