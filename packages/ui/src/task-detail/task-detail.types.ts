import type { ReactNode } from "react"

export type TaskDetailStatus = "todo" | "doing" | "done" | "blocked"

export interface TaskDetailProps {
  title: string
  description?: string
  status?: TaskDetailStatus
  /** Telemetry id shown next to the title when no `meta` slot is used. */
  taskId?: string
  /** Metadata block — typically a `<TaskMeta variant="plain" … />`. */
  meta?: ReactNode
  /** Action row. When omitted, a default action is rendered from the props below. */
  actions?: ReactNode
  /** Label for the built-in primary action, shown in place of custom `actions`. */
  primaryActionLabel?: string
  onPrimaryAction?: () => void
  children?: ReactNode
  className?: string
}
