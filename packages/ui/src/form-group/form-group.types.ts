import type * as React from "react"

export interface FormGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Group legend, rendered as the accessible name of the group. */
  legend?: React.ReactNode
  /** Explicit `id` for the legend element. Generated when omitted and a legend is present. */
  legendId?: string
  /** Supporting copy under the legend, referenced by `aria-describedby`. */
  description?: React.ReactNode
  /** Explicit `id` for the description element. Generated when omitted and a description is present. */
  descriptionId?: string
  /** Grouped controls. */
  children?: React.ReactNode
}
