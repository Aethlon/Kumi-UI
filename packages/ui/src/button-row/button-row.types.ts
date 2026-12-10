import type * as React from "react"

export interface ButtonRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Buttons (or other actions) laid out in the row. */
  children?: React.ReactNode
}
