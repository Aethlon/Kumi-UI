export interface TaskMetaItem {
  label: string
  value: string
}

export interface TaskMetaProps {
  /** Telemetry record id, e.g. "T-1042". */
  taskId?: string
  assignee?: string
  /** Due label, e.g. "Fri 17:00". */
  due?: string
  priority?: string
  status?: string
  created?: string
  /** Extra label/value cells appended after the structured fields. */
  items?: TaskMetaItem[]
  className?: string
}
