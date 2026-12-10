import type * as React from "react"

export interface FrameFooterProps extends React.HTMLAttributes<HTMLElement> {
  /** Dotmatrix telemetry meta (counts, ids, status) shown opposite the content. */
  meta?: string
  /** Right-aligned controls, typically a primary or secondary action. */
  actions?: React.ReactNode
  /** Leading content: summary copy or inline controls. */
  children?: React.ReactNode
}
