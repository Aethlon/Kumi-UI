import type * as React from "react"

export interface ActionRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Leading slot opposite the actions (status line, consent copy, meta).
   * When omitted, `children` follow the `align` variant alone.
   */
  leading?: React.ReactNode
  /** Action controls (Buttons) pinned to the trailing edge. */
  children?: React.ReactNode
}
