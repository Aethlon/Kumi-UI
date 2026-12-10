import type * as React from "react"

export interface RunCloneProps extends Omit<React.HTMLAttributes<HTMLElement>, "onCopy"> {
  runId?: string
  title?: string
  subtitle?: string
  /** Suggested name for the clone, editable inline before confirming. */
  initialName?: string
  disabled?: boolean
  onClone?: (name: string) => void
  onCancel?: () => void
}
