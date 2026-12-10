export type CoderFileStatus = "pending" | "running" | "done" | "failed"

export interface CoderFileEdit {
  id: string
  /** Repository-relative file path, rendered in dotmatrix type. */
  path: string
  additions: number
  deletions: number
  status: CoderFileStatus
  /** Short summary of the edit, shown as secondary copy. */
  summary?: string
}

export interface CoderPanelProps {
  title?: string
  subtitle?: string
  files: CoderFileEdit[]
  /** When provided, each file row gets an advance button. */
  onAdvanceFile?: (id: string) => void
  className?: string
}
