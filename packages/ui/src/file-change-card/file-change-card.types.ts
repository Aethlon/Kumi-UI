import type * as React from "react"

export type FileChangeStatus = "added" | "modified" | "deleted" | "renamed"

export interface FileChangeCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children" | "onSelect"> {
  path: string
  status?: FileChangeStatus
  additions?: number
  deletions?: number
  language?: string
  selected?: boolean
  onSelect?: (path: string) => void
}
