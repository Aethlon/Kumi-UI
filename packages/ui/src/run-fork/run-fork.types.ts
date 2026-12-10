export type RunForkStatus = "idle" | "forking" | "forked"

export interface RunForkProps {
  sourceLabel?: string
  sourceBranch?: string
  sourceCheckpoint?: string
  title?: string
  description?: string
  branchName?: string
  defaultBranchName?: string
  disabled?: boolean
  status?: RunForkStatus
  defaultStatus?: RunForkStatus
  onFork?: (branchName: string) => void
  onForked?: (branchName: string) => void
  density?: "comfortable" | "compact"
  className?: string
}
