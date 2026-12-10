import type * as React from "react"

export interface MessageGroupProps extends React.HTMLAttributes<HTMLElement> {
  /** Sender name shown in the group header. */
  label?: string
  /** Timestamp shown in dotmatrix type beside the label. */
  time?: string
  /** Avatar initials shown beside the label. */
  initials?: string
  /** Render the header as a centered divider instead of a sender row. */
  divider?: boolean
  /** Message rows in this group. */
  children?: React.ReactNode
}
