import type * as React from "react"

export interface SubmitActionsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** Primary submit button label. */
  submitLabel?: string
  /** Optional secondary (ghost) button label; omit to hide it. */
  secondaryLabel?: string
  /** Helper/status text shown opposite the actions. */
  status?: React.ReactNode
  loading?: boolean
  disabled?: boolean
  onSubmit?: () => void
  onSecondary?: () => void
}
