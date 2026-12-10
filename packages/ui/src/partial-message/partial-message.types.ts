import type * as React from "react"

export interface PartialMessageProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Partial text snapshot received so far. Ignored when `children` is set. */
  text?: string
  /** Status label under the bubble. Defaults to `Still sending…`. */
  label?: string
  /** Optional completion percentage, clamped to 0–100. Renders a progress bar when set. */
  progress?: number
  /** Trail a streaming caret after the partial text. Defaults to `true`. */
  showCursor?: boolean
  /** Custom partial content; overrides `text` when provided. */
  children?: React.ReactNode
}
