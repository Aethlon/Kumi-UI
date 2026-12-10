export type DelegatedTaskStatus = "queued" | "running" | "done" | "blocked"

export interface DelegatedTask {
  id: string
  title: string
  /** Agent or person the task was delegated to. */
  assignee: string
  status: DelegatedTaskStatus
  /** 0–100; only rendered as a bar while running. */
  progress?: number
}

export interface DelegationPanelProps {
  title?: string
  /** Who delegated the work, e.g. "Atlas". */
  from?: string
  tasks: DelegatedTask[]
  /** When set, task titles become buttons that report selection. */
  onSelectTask?: (id: string) => void
  className?: string
}
