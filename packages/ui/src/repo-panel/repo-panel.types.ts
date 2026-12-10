import type * as React from "react"

export interface RepoPanelBranch {
  name: string
  commits?: number
  active?: boolean
}

export type RepoPanelVisibility = "public" | "private"

export interface RepoPanelProps extends React.HTMLAttributes<HTMLElement> {
  name: string
  owner?: string
  description?: string
  defaultBranch?: string
  branches?: RepoPanelBranch[]
  filesCount?: number
  commits?: number
  language?: string
  visibility?: RepoPanelVisibility
  updatedAt?: string
  branch?: string
  onBranchChange?: (branch: string) => void
  onOpen?: () => void
}
