import type * as React from "react"

export interface LayoutFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * Stretch to fill the parent height (`min-h-full`, `data-fill`) so a
   * LayoutBody flexes between header and footer in an app shell.
   */
  fillHeight?: boolean
  /** Page slots: LayoutHeader, LayoutBody, LayoutFooter and sections. */
  children?: React.ReactNode
}
