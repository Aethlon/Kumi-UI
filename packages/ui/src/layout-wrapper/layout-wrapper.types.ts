import type * as React from "react"

export interface LayoutWrapperProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rendered content. */
  children?: React.ReactNode
}
