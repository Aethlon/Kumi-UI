import type * as React from "react"

export interface LayoutBodyProps extends React.HTMLAttributes<HTMLElement> {
  /**
   * Allow the body to scroll vertically inside a filled LayoutFrame
   * (`data-scroll`, `overflow-y-auto`) while header/footer stay pinned.
   */
  scroll?: boolean
  /** Page content: sections, panels and prose. */
  children?: React.ReactNode
}
