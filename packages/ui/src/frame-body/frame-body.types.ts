import type * as React from "react"

export interface FrameBodyProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Rendered content. */
  children?: React.ReactNode
  /**
   * Allow the body to scroll vertically inside a fixed-height frame.
   * Adds `data-scroll` and `overflow-y-auto`; the frame header/footer stay put.
   */
  scroll?: boolean
}
