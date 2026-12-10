import type * as React from "react"

export type TaskAssigneeAvailability = "available" | "busy" | "offline"

export interface TaskAssignee {
  id: string
  name: string
  role?: string
  avatarUrl?: string
  /** Fallback initials; derived from the name when omitted. */
  initials?: string
  availability?: TaskAssigneeAvailability
  /** Active task count shown as dotmatrix load meta. */
  load?: number
}

export interface TaskAssignmentProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "onChange" | "defaultValue"> {
  /** Task being assigned; shown in the header when given. */
  taskTitle?: string
  /** Dotmatrix task id shown beside the title, e.g. "#T-482". */
  taskId?: string
  assignees: TaskAssignee[]
  /** Controlled assignee id. `null` means unassigned. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (assigneeId: string | null, assignee?: TaskAssignee) => void
  /** Header label. Defaults to "Assignee". */
  label?: string
  disabled?: boolean
}
