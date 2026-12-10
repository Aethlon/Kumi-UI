import type * as React from "react"

export interface NavGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Group heading, rendered in dotmatrix uppercase. */
  label: React.ReactNode
  /** Optional leading icon beside the label. */
  icon?: React.ReactNode
  /** Optional count shown in a `Badge` beside the label. */
  badge?: React.ReactNode
  /** Controlled open state. */
  open?: boolean
  /** Initial open state when uncontrolled. */
  defaultOpen?: boolean
  /** Called when the trigger toggles the group. */
  onOpenChange?: (open: boolean) => void
  children?: React.ReactNode
}
