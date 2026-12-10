import type * as React from "react"

export interface FormActionsProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Optional leading status text, e.g. "2 fields remaining". Rendered on the left. */
  status?: React.ReactNode
  /** Action buttons (typically Cancel / Save). */
  children?: React.ReactNode
}
