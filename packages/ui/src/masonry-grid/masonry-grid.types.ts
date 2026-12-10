import type * as React from "react"

export interface MasonryGridProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode
  /** Balance column heights. @default true */
  balance?: boolean
}
