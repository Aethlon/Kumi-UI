import type * as React from "react"

export interface DiffStatBarProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  additions: number
  deletions: number
  filesChanged?: number
  showCounts?: boolean
  label?: string
}
