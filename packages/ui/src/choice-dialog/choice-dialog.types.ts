import type { ReactNode } from "react"

export interface ChoiceDialogOption {
  /** Unique option value passed to `onConfirm` / `onValueChange`. */
  value: string
  /** Option label. */
  label: ReactNode
  /** Optional supporting copy under the label. */
  description?: ReactNode
  /** Disables this option. */
  disabled?: boolean
}

export interface ChoiceDialogProps {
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
  /** Radio options to choose from. */
  options: ChoiceDialogOption[]
  /** Controlled selected value. */
  value?: string
  /** Initial selected value when uncontrolled. */
  defaultValue?: string
  /** Called when the selection changes. */
  onValueChange?: (value: string) => void
  /** Label for the confirm action. */
  confirmLabel?: string
  /** Label for the cancel action. */
  cancelLabel?: string
  /** Called with the selected value on confirm; the dialog then closes. */
  onConfirm?: (value: string) => void
  /** Called when cancelled. */
  onCancel?: () => void
  /** Extra classes merged onto the dialog surface. */
  className?: string
}
