import type * as React from "react"

export interface CancelActionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** Cancel (leave without saving) button label. */
  cancelLabel?: string
  /** Optional destructive discard button label; omit to hide it. */
  discardLabel?: string
  /** Helper/status text shown opposite the actions. */
  status?: React.ReactNode
  disabled?: boolean
  onCancel?: () => void
  onDiscard?: () => void
}
