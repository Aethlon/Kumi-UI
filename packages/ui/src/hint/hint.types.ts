import type * as React from "react"

export interface HintProps extends React.HTMLAttributes<HTMLParagraphElement> {
  /**
   * Leading glyph. Boxless by default (no icon); pass a phosphor light icon
   * node to show one, keep `undefined` for a plain text hint.
   */
  icon?: React.ReactNode
  /** Hint copy. */
  children?: React.ReactNode
}
