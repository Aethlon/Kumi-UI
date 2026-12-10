import type * as React from "react"

export interface BranchPanelBranch {
  id: string
  name: string
  current?: boolean
  ahead?: number
  behind?: number
  upstream?: string
  updatedAt?: string
}

export interface BranchPanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect"> {
  branches: BranchPanelBranch[]
  title?: string
  selectedId?: string
  defaultSelectedId?: string
  onSelect?: (branch: BranchPanelBranch) => void
}
