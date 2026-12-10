import type * as React from "react"

export interface FieldLabelProps extends React.LabelHTMLAttributes<HTMLLabelElement> {
  /** Render a required mark after the label text. */
  required?: boolean
  /** Render an "(optional)" suffix after the label text. Ignored when `required` is set. */
  optional?: boolean
  /** Label text. */
  children: React.ReactNode
}
