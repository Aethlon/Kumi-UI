import type { ReactNode } from "react"

export interface AlertModalProps {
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
  /** Optional body content below the description. */
  children?: ReactNode
  /** Label for the single acknowledgement action. */
  actionLabel?: string
  /** Called when the acknowledgement action is pressed. */
  onAction?: () => void
  /** Called whenever the modal closes (action, Esc, overlay or X). */
  onClose?: () => void
  /** Show the built-in close (X) button. */
  showCloseButton?: boolean
}
