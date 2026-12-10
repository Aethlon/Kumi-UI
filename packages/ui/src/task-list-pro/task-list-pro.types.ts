export type TaskPriority = "low" | "normal" | "high" | "urgent"

export interface TaskListItem {
  id: string
  title: string
  priority: TaskPriority
  done?: boolean
  /** Assignee display name; rendered as an initials chip. */
  assignee?: string
  /** Due label in dotmatrix type, e.g. "17:00" or "Fri". */
  due?: string
}

export interface TaskListProProps {
  title?: string
  tasks: TaskListItem[]
  /** When set, each row gets a completion checkbox. */
  onToggle?: (id: string, done: boolean) => void
  /** When set, titles become buttons that report selection. */
  onSelect?: (id: string) => void
  selectedId?: string
  className?: string
}
