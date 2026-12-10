import type * as React from "react"

export interface CodeFooterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Source text; line/character counts are derived when not given explicitly. */
  code?: string
  lineCount?: number
  charCount?: number
  /** 1-based cursor line for the `Ln` readout. */
  cursorLine?: number
  /** 1-based cursor column for the `Col` readout. */
  cursorColumn?: number
  language?: string
  encoding?: string
  branch?: string
  /** Extra status node rendered at the trailing edge. */
  status?: React.ReactNode
  children?: React.ReactNode
}
