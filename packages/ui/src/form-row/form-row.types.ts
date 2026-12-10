import type * as React from "react"

export interface FormRowProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Row fields. */
  children?: React.ReactNode
}
