export type RunBranchStatus = "current" | "running" | "done" | "paused" | "failed"

export interface RunBranch {
  id: string
  label: string
  agent?: string
  status: RunBranchStatus
  head?: string
  updatedAt?: string
  detail?: string
}

export interface RunBranchViewProps {
  branches: RunBranch[]
  title?: string
  subtitle?: string
  currentBranchId?: string
  selectedBranchId?: string
  defaultSelectedBranchId?: string
  onSelectBranch?: (id: string) => void
  onForkBranch?: (id: string) => void
  density?: "comfortable" | "compact"
  className?: string
}
