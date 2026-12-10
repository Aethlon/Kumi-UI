import { Clock, Flag } from "@phosphor-icons/react"

import { Checkbox } from "../checkbox/checkbox"
import { cn } from "@kumi/utils"

import {
  taskListProVariants,
  taskPriorityVariants,
  type TaskListProVariantProps,
} from "./task-list-pro.variants"
import type { TaskListItem, TaskListProProps } from "./task-list-pro.types"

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
        "min-w-0 flex-1 truncate text-left text-sm font-normal outline-none transition-[color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
        task.done ? "text-muted-foreground" : "text-foreground",
      )}
    >
      {task.title}
    </button>
  ) : (
    <span
      aria-current={selected || undefined}
      className={cn(
        "min-w-0 flex-1 truncate text-sm font-normal",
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
      className={cn(
        "flex items-center gap-2.5 rounded-lg px-2 py-1.5 transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
        selected ? "bg-muted/70" : "hover:bg-muted/50",
      )}
    >
      <Checkbox
        checked={task.done ?? false}
        disabled={!onToggle}
        aria-label={task.title}
        onCheckedChange={(checked) => onToggle?.(task.id, checked === true)}
        className="shrink-0 disabled:cursor-default disabled:opacity-100"
      />
      {title}
      <span className={taskPriorityVariants({ priority: task.priority })}>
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
          className="grid size-6 shrink-0 place-items-center rounded-full border border-border/35 bg-muted/60 font-dotmatrix text-[0.6rem] text-muted-foreground"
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
  return (
    <section
      data-slot="task-list-pro"
      aria-label={title ?? "Tasks"}
      className={cn(taskListProVariants({ variant }), className)}
    >
      {title ? (
        <div className="flex items-baseline justify-between gap-3 px-1">
          <p className="text-sm font-normal text-foreground">{title}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {tasks.filter((task) => task.done).length}/{tasks.length} done
          </p>
        </div>
      ) : null}
      {tasks.length > 0 ? (
        <ul className="flex flex-col">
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
        <p className="px-1 py-2 text-sm font-normal text-muted-foreground">No tasks.</p>
      )}
    </section>
  )
}

export { TaskListPro }
