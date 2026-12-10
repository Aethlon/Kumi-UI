import type { ReactNode } from "react"

export interface ConfirmDialogProps {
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
  /** Warning copy rendered under the title. */
  description?: ReactNode
  /** Telemetry meta line (dotmatrix). */
  meta?: string
  /** Label for the confirm action. */
  confirmLabel?: string
  /** Label for the cancel action. */
  cancelLabel?: string
  /** Disables the confirm action (e.g. while a request is in flight). */
  loading?: boolean
  /** Called when the confirm action is pressed; the dialog then closes. */
  onConfirm?: () => void
  /** Called when the cancel action is pressed. */
  onCancel?: () => void
}
