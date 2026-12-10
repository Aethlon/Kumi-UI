import type * as React from "react"

export interface RichTooltipProps {
  /** Tooltip heading shown above the description. */
  title?: React.ReactNode
  /** Supporting copy rendered under the title. */
  description?: React.ReactNode
  /** Dotmatrix telemetry rendered in the footer row. */
  meta?: React.ReactNode
  /** Shortcut chip rendered opposite the meta footer. */
  shortcut?: React.ReactNode
  /** Trigger content. Defaults to a ghost info-icon button. */
  children?: React.ReactNode
  /** Accessible label for an icon-only trigger. */
  triggerLabel?: string
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
  /** Hover/focus delay in ms before the tooltip opens. */
  delay?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Panel class merged after the variant classes. */
  className?: string
}
