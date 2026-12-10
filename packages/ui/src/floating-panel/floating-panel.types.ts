import type { ReactNode } from "react"

export interface FloatingPanelProps {
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes. */
  onOpenChange?: (open: boolean) => void
  /** Label for the built-in trigger button. Set to `null` to render none. */
  triggerLabel?: string | null
  /** Heading rendered in the header. */
  title: ReactNode
  /** Supporting copy rendered under the title. */
  description?: ReactNode
  /** Telemetry meta line (dotmatrix). */
  meta?: string
  /** Body content. */
  children?: ReactNode
  /** Footer slot. */
  footer?: ReactNode
  /** Corner the panel anchors to relative to its trigger. */
  corner?: "bottom-right" | "bottom-left" | "top-right" | "top-left"
  /** Show the built-in close (X) button. */
  showCloseButton?: boolean
  /** Extra classes merged onto the panel surface. */
  className?: string
}
