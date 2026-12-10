import type * as React from "react"

export type VisuallyHiddenElement = "span" | "div" | "p"

export interface VisuallyHiddenProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Element rendered for the hidden content. @default "span" */
  as?: VisuallyHiddenElement
  children?: React.ReactNode
}
