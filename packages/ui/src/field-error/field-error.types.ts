import type * as React from "react"

export interface FieldErrorProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Error message for one field. Renders nothing when empty. */
  children?: React.ReactNode
}
