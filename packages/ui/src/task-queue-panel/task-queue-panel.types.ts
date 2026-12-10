import type * as React from "react"

export type QueuedTaskPriority = "high" | "normal" | "low"

export interface QueuedTask {
  id: string
  title: string
  detail?: string
  priority?: QueuedTaskPriority
  /** Assignee worker name; rendered as a mark with screen-reader text. */
  assignee?: string
  /** Dotmatrix wait label, e.g. "waiting 02:14". */
  wait?: string
}

export interface TaskQueuePanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "onSelect"> {
  title?: string
  subtitle?: string
  tasks: QueuedTask[]
  /** Fired by each row's remove button. Omit for built-in removal. */
  onRemove?: (task: QueuedTask) => void
  /** Fired by Clear. Omit for built-in clearing. */
  onClear?: () => void
  /** When given, task titles become buttons firing this callback. */
  onSelectTask?: (task: QueuedTask) => void
  emptyTitle?: string
  emptyDetail?: string
}
