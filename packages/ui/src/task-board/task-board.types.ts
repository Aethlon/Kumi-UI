export interface TaskBoardCard {
  id: string
  title: string
  /** Telemetry line under the title, e.g. "T-1042 · due 17:00". */
  meta?: string
  assignee?: string
}

export interface TaskBoardColumn {
  id: string
  title: string
  tasks: TaskBoardCard[]
}

export interface TaskBoardProps {
  title?: string
  columns: TaskBoardColumn[]
  className?: string
}
