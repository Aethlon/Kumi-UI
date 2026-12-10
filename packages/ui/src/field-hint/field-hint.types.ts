import type * as React from "react"

export interface FieldHintProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /** Hint text associated with a control through its `id`. Renders nothing when empty. */
  children?: React.ReactNode
}
