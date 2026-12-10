import type * as React from "react"

export interface StackLayoutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  children?: React.ReactNode
}
