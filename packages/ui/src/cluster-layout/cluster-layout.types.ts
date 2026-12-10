import type * as React from "react"

export interface ClusterLayoutProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange"> {
  children?: React.ReactNode
}
