import { ClockIcon as Clock, FlagIcon as Flag } from "@kumi/icons"

import { Checkbox } from "../checkbox/checkbox"
import { cn } from "@kumi/utils"

import {
  taskListProVariants,
  taskPriorityVariants,
  type TaskListProVariantProps,
} from "./task-list-pro.variants"
import type { TaskListItem, TaskListProProps } from "./task-list-pro.types"

/* Keyed counters remount on change so the delta settles in with a 240ms eased
   tween; reduced motion renders the final number without the animation. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function initials(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function TaskRow({
  task,
  selected,
  onToggle,
  onSelect,
}: {
  task: TaskListItem
  selected: boolean
  onToggle?: (id: string, done: boolean) => void
  onSelect?: (id: string) => void
}) {
  const title = onSelect ? (
    <button
      type="button"
      onClick={() => onSelect(task.id)}
      aria-current={selected || undefined}
      className={cn(
        "min-h-11 min-w-0 flex-1 truncate rounded text-left text-sm font-normal outline-none transition-[color,opacity] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70 sm:min-h-0",
        task.done ? "text-muted-foreground" : "text-foreground",
      )}
    >
      {task.title}
    </button>
  ) : (
    <span
      aria-current={selected || undefined}
      className={cn(
        "min-w-0 flex-1 truncate text-sm font-normal transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
        task.done ? "text-muted-foreground" : "text-foreground",
      )}
    >
      {task.title}
    </span>
  )

  return (
    <li
      data-slot="task-list-pro-row"
      data-selected={selected || undefined}
      data-done={task.done || undefined}
      className={cn(
        "flex min-h-11 min-w-0 items-center gap-2.5 rounded-lg px-2 py-1.5 transition-[background-color,box-shadow] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
        selected
          ? "bg-muted/70 shadow-[inset_2px_0_0_var(--brand)]"
          : "hover:bg-muted/50 active:bg-muted/65",
      )}
    >
      <Checkbox
        checked={task.done ?? false}
        disabled={!onToggle}
        aria-label={task.title}
        onCheckedChange={(checked) => onToggle?.(task.id, checked === true)}
        className="shrink-0 after:-inset-3.5 disabled:cursor-default disabled:opacity-100"
      />
      {title}
      <span
        className={cn(
          taskPriorityVariants({ priority: task.priority }),
          "transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none",
        )}
      >
        <Flag size={12} weight="light" aria-hidden />
        <span className="hidden min-[420px]:inline">{task.priority}</span>
        <span className="sr-only">{task.priority} priority</span>
      </span>
      {task.due ? (
        <span className="hidden shrink-0 items-center gap-1 font-dotmatrix text-xs text-muted-foreground min-[420px]:inline-flex">
          <Clock size={12} weight="light" aria-hidden />
          {task.due}
        </span>
      ) : null}
      {task.assignee ? (
        <span
          title={task.assignee}
          aria-label={`Assigned to ${task.assignee}`}
          className="grid size-6 shrink-0 place-items-center rounded-full border border-border/35 bg-muted/60 font-dotmatrix text-[0.6rem] text-muted-foreground transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-reduce:transition-none"
        >
          {initials(task.assignee)}
        </span>
      ) : null}
    </li>
  )
}

/**
 * Dense task rows with priority signals, due times, and assignee chips.
 * Optional completion checkboxes (`onToggle`) and selectable titles
 * (`onSelect`) are plain callbacks — the caller owns the state.
 */
function TaskListPro({
  title,
  tasks,
  onToggle,
  onSelect,
  selectedId,
  variant,
  className,
}: TaskListProProps & TaskListProVariantProps) {
  const done = tasks.filter((task) => task.done).length

  return (
    <section
      data-slot="task-list-pro"
      aria-label={title ?? "Tasks"}
      className={cn(taskListProVariants({ variant }), className)}
    >
      {title ? (
        <div className="flex items-baseline justify-between gap-3 px-1">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p
            className="font-dotmatrix text-xs text-muted-foreground tabular-nums"
            aria-live="polite"
          >
            <span key={`${done}-${tasks.length}`} className={ROLL}>
              {done}/{tasks.length} done
            </span>
          </p>
        </div>
      ) : null}
      {tasks.length > 0 ? (
        <ul className="s02-list-in flex flex-col">
          {tasks.map((task) => (
            <TaskRow
              key={task.id}
              task={task}
              selected={selectedId === task.id}
              onToggle={onToggle}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : (
        <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none px-1 py-2 text-sm font-normal text-muted-foreground">
          No tasks.
        </p>
      )}
    </section>
  )
}

export { TaskListPro }
