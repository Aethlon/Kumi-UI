import type { ReactNode } from "react"

export interface ModalProps {
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the open state changes (Esc, overlay click, close button). */
  onOpenChange?: (open: boolean) => void
  /** Label for the built-in trigger button. Set to `null` to render no trigger. */
  triggerLabel?: string | null
  /** Heading rendered in the header slot. */
  title: ReactNode
  /** Supporting copy rendered under the title. */
  description?: ReactNode
  /** Telemetry meta line (dotmatrix), e.g. an ID or timestamp. */
  meta?: string
  /** Body content. */
  children?: ReactNode
  /** Footer slot — typically Cancel / confirm buttons. */
  footer?: ReactNode
  /** Show the built-in close (X) button. */
  showCloseButton?: boolean
  /** Extra classes merged onto the dialog surface. */
  className?: string
}
