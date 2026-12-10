import type { ReactNode } from "react"

export interface WizardStep {
  /** Stable step id. */
  id: string
  /** Step label shown in the progress indicator. */
  label: ReactNode
  /** Optional supporting copy shown under the step title. */
  description?: ReactNode
  /** Step body content. */
  content: ReactNode
}

export interface WizardDialogProps {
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
  /** Ordered steps; one is visible at a time. */
  steps: WizardStep[]
  /** Step shown first on open. */
  startStep?: number
  /** Label for the cancel action. */
  cancelLabel?: string
  /** Label for the back action. */
  backLabel?: string
  /** Label for the next action. */
  nextLabel?: string
  /** Label for the finish action on the last step. */
  finishLabel?: string
  /** Called with the final step index on finish; the dialog then closes. */
  onComplete?: (stepIndex: number) => void
  /** Called when cancelled. */
  onCancel?: () => void
  /** Called whenever the visible step changes. */
  onStepChange?: (stepIndex: number) => void
  /** Extra classes merged onto the dialog surface. */
  className?: string
}
