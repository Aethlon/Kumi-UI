export type TodoColumnId = "todo" | "doing" | "done"

export interface TodoTask {
  id: string
  title: string
  column: TodoColumnId
  /** Small telemetry line under the title, e.g. "T-1042" or a due time. */
  detail?: string
}

export interface TodoBoardProps {
  title?: string
  tasks: TodoTask[]
  /**
   * Called when a task checkbox flips. The caller moves the task between
   * columns (checking → `done`, unchecking → `todo`) so state stays controlled.
   */
  onToggle?: (id: string, done: boolean) => void
  className?: string
}
