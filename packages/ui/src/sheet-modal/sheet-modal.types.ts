import type { ReactNode } from "react"

export interface SheetModalProps {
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
  /** Footer slot; when omitted a Close button footer is rendered. */
  footer?: ReactNode
  /** Edge the sheet attaches to. */
  side?: "top" | "right" | "bottom" | "left"
  /** Show the built-in close (X) button. */
  showCloseButton?: boolean
  /** Extra classes merged onto the sheet surface. */
  className?: string
}
