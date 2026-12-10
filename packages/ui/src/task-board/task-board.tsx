import { Badge } from "../badge/badge"
import { cn } from "@kumi/utils"

import { taskBoardVariants, type TaskBoardVariantProps } from "./task-board.variants"
import type { TaskBoardProps } from "./task-board.types"

/**
 * Kanban-lite, view-only: columns with counts and static task cards.
 * Cards are deliberately not draggable and carry no move controls — use
 * `kanban-board` when dragging between columns is the interaction, and
 * `todo-board` when a checkbox should short-circuit a card to Done.
 */
function TaskBoard({
  title = "Task board",
  columns,
  variant,
  className,
}: TaskBoardProps & TaskBoardVariantProps) {
  return (
    <section
      data-slot="task-board"
      aria-label={title}
      className={cn(taskBoardVariants({ variant }), className)}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {columns.reduce((sum, column) => sum + column.tasks.length, 0)} tasks
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 min-[720px]:grid-cols-3">
        {columns.map((column) => (
          <div
            key={column.id}
            data-slot="task-board-column"
            className="flex min-w-0 flex-col gap-2 rounded-xl border border-border/35 bg-muted/30 p-2.5"
          >
            <div className="flex items-center justify-between gap-2 px-0.5">
              <h3 className="truncate text-micro font-normal tracking-wide text-muted-foreground uppercase">
                {column.title}
              </h3>
              <Badge
                variant="outline"
                className="font-dotmatrix text-[0.65rem] tabular-nums"
                aria-label={`${column.tasks.length} tasks in ${column.title}`}
              >
                {column.tasks.length}
              </Badge>
            </div>

            {column.tasks.length > 0 ? (
              <ul aria-label={`${column.title} tasks`} className="flex flex-col gap-2">
                {column.tasks.map((task) => (
                  <li
                    key={task.id}
                    className="rounded-lg border border-border/35 bg-card px-2.5 py-2 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] hover:bg-muted/50"
                  >
                    <p className="text-sm font-normal text-foreground">{task.title}</p>
                    {task.meta || task.assignee ? (
                      <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 font-dotmatrix text-xs text-muted-foreground">
                        {task.meta ? <span>{task.meta}</span> : null}
                        {task.assignee ? <span>{task.assignee}</span> : null}
                      </p>
                    ) : null}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="rounded-lg border border-dashed border-border/35 px-2.5 py-3 text-center text-xs font-normal text-muted-foreground">
                No tasks
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

export { TaskBoard }
