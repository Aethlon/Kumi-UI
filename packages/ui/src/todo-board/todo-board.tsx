import { Badge } from "../badge/badge"
import { Checkbox } from "../checkbox/checkbox"
import { cn } from "@kumi/utils"

import { todoBoardVariants, type TodoBoardVariantProps } from "./todo-board.variants"
import type { TodoBoardProps, TodoColumnId, TodoTask } from "./todo-board.types"

const COLUMNS: { id: TodoColumnId; label: string; dot: string }[] = [
  { id: "todo", label: "To do", dot: "bg-muted-foreground/50" },
  { id: "doing", label: "Doing", dot: "bg-rx-sky" },
  { id: "done", label: "Done", dot: "bg-rx-emerald" },
]

/* Keyed counters remount on change so the delta settles in with a 240ms eased
   tween; reduced motion renders the final value without the animation. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function TodoRow({
  task,
  onToggle,
}: {
  task: TodoTask
  onToggle?: (id: string, done: boolean) => void
}) {
  const done = task.column === "done"
  return (
    <li
      data-column={task.column}
      data-done={done || undefined}
      className="flex min-h-11 items-start gap-2 rounded-lg border border-border/35 bg-background/60 px-2.5 py-2 transition-[background-color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/50 active:bg-muted/65"
    >
      <Checkbox
        checked={done}
        disabled={!onToggle}
        aria-label={task.title}
        onCheckedChange={(checked) => onToggle?.(task.id, checked === true)}
        className="mt-0.5 shrink-0 after:-inset-3.5 disabled:cursor-default disabled:opacity-100"
      />
      <span className="min-w-0 flex-1">
        <span
          className={cn(
            "block truncate text-sm font-normal transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
            done ? "text-muted-foreground" : "text-foreground",
          )}
        >
          {task.title}
        </span>
        {task.detail ? (
          <span className="block font-dotmatrix text-xs text-muted-foreground">{task.detail}</span>
        ) : null}
      </span>
      <span className="sr-only">({task.column})</span>
    </li>
  )
}

/**
 * Mini todo/doing/done board driven by checkboxes. Columns stack on narrow
 * screens (single column at 390px). Controlled: `onToggle` reports the flip
 * and the caller reassigns the task's column — see the example.
 */
function TodoBoard({
  title = "Tasks",
  tasks,
  onToggle,
  variant,
  className,
}: TodoBoardProps & TodoBoardVariantProps) {
  return (
    <section
      data-slot="todo-board"
      aria-label={title}
      className={cn(todoBoardVariants({ variant }), className)}
    >
      <p className="text-sm font-normal text-foreground">{title}</p>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((task) => task.column === column.id)
          return (
            <div key={column.id} className="flex min-w-0 flex-col gap-2">
              <div className="flex items-center justify-between gap-2 px-0.5">
                <h3 className="flex min-w-0 items-center gap-1.5 text-micro font-normal tracking-wide text-muted-foreground uppercase">
                  <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", column.dot)} />
                  <span className="truncate">{column.label}</span>
                </h3>
                <Badge
                  variant="outline"
                  className="font-dotmatrix text-[0.65rem] tabular-nums"
                  aria-label={`${columnTasks.length} tasks in ${column.label}`}
                >
                  <span key={columnTasks.length} className={ROLL}>
                    {columnTasks.length}
                  </span>
                </Badge>
              </div>
              {columnTasks.length > 0 ? (
                <ul aria-label={`${column.label} tasks`} className="s02-list-in flex flex-col gap-2">
                  {columnTasks.map((task) => (
                    <TodoRow key={task.id} task={task} onToggle={onToggle} />
                  ))}
                </ul>
              ) : (
                <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none rounded-lg border border-dashed border-border/35 px-2.5 py-3 text-center text-xs font-normal text-muted-foreground">
                  Nothing here
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { TodoBoard }
