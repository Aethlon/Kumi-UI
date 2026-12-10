import type { ReactNode } from "react"

export interface PromptModalProps {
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
  /** Form field label. */
  label?: string
  /** Input placeholder. */
  placeholder?: string
  /** Initial input value; restored each time the modal opens. */
  defaultValue?: string
  /** Native input type. */
  type?: string
  /** Require a non-empty value before submit is enabled. */
  required?: boolean
  /** Label for the submit action. */
  submitLabel?: string
  /** Label for the cancel action. */
  cancelLabel?: string
  /** Called with the entered value on submit; the modal then closes. */
  onSubmit?: (value: string) => void
  /** Called when cancelled. */
  onCancel?: () => void
  /** Extra classes merged onto the dialog surface. */
  className?: string
}
