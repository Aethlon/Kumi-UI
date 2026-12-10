import type * as React from "react"

export type RunDiffFileStatus = "added" | "modified" | "deleted" | "renamed"

export interface RunDiffFile {
  id?: string
  path: string
  status: RunDiffFileStatus
  additions?: number
  deletions?: number
}

export interface RunDiffProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  files?: RunDiffFile[]
  /** Runs touched, shown in the summary strip when provided. */
  runsChanged?: number
  title?: string
  subtitle?: string
  onSelect?: (file: RunDiffFile, index: number) => void
}
