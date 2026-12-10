import type * as React from "react"

export interface CommitCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  sha: string
  message: string
  author?: string
  date?: string
  additions?: number
  deletions?: number
  verified?: boolean
  onSelect?: (sha: string) => void
}
