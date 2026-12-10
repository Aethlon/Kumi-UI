import type * as React from "react"

export interface InputPrefixProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "prefix"> {
  /** Leading prefix rendered inside the field, e.g. an icon, "@", or "$". */
  prefix?: React.ReactNode
  /** The field itself — render an `<Input>` here so prefix padding applies to it. */
  children?: React.ReactNode
}
