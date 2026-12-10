import type * as React from "react"

export interface InputAdornmentProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Leading adornment (icon, symbol, or text), overlaid inside the field's start edge. */
  start?: React.ReactNode
  /** Trailing adornment (clear button, unit, status icon), overlaid inside the field's end edge. */
  end?: React.ReactNode
  /** The field itself — render an `<Input>` here so slot padding applies to it. */
  children?: React.ReactNode
}
