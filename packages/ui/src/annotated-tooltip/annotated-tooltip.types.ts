import type * as React from "react"

export interface AnnotatedTooltipProps {
  /** Callout heading. */
  title?: React.ReactNode
  /** Callout body copy. */
  description?: React.ReactNode
  /** Short dotmatrix annotation index shown as a chip (e.g. "01"). */
  annotation?: string
  /** Dotmatrix telemetry rendered in the callout footer. */
  meta?: React.ReactNode
  /** Accessible label for the dot trigger. */
  triggerLabel?: string
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  sideOffset?: number
  /** Hover/focus delay in ms before the callout opens. */
  delay?: number
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /** Panel class merged after the variant classes. */
  className?: string
}
