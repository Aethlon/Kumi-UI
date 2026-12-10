import type * as React from "react"

export interface LayoutFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Dotmatrix telemetry meta (counts, ids, status) shown opposite the content. */
  meta?: string
  /** Right-aligned controls, typically small buttons or links. */
  actions?: React.ReactNode
  /** Leading content: summary copy, legal line, or inline controls. */
  children?: React.ReactNode
}
