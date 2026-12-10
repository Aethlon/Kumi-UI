import * as React from "react"
import { CircleDashed, Queue, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"
import { AgentMark } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import type { QueuedTask, QueuedTaskPriority, TaskQueuePanelProps } from "./task-queue-panel.types"
import {
  taskQueuePanelVariants,
  type TaskQueuePanelVariantProps,
} from "./task-queue-panel.variants"

const PRIORITY_META: Record<QueuedTaskPriority, { label: string; className: string }> = {
  high: { label: "High", className: "bg-rx-rose/12 text-rx-rose" },
  normal: { label: "Normal", className: "bg-rx-sky/12 text-rx-sky" },
  low: { label: "Low", className: "bg-muted text-muted-foreground" },
}

function TaskQueuePanel({
  title = "Task queue",
  subtitle = "Waiting to be dispatched",
  tasks,
  onRemove,
  onClear,
  onSelectTask,
  emptyTitle = "Queue is empty",
  emptyDetail = "New tasks will appear here in order.",
  variant,
  className,
  ...props
}: TaskQueuePanelProps & TaskQueuePanelVariantProps) {
  const [removedIds, setRemovedIds] = React.useState<ReadonlySet<string>>(new Set())
  const uncontrolled = onRemove === undefined && onClear === undefined
  const visibleTasks = uncontrolled
    ? tasks.filter((task) => !removedIds.has(task.id))
    : tasks

  function remove(task: QueuedTask) {
    onRemove?.(task)
    if (onRemove === undefined) {
      setRemovedIds((current) => new Set(current).add(task.id))
    }
  }

  function clear() {
    onClear?.()
    if (onClear === undefined) {
      setRemovedIds(new Set(tasks.map((task) => task.id)))
    }
  }

  return (
    <section
      data-slot="task-queue-panel"
      aria-label={title}
      className={cn(taskQueuePanelVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/25 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/45 text-rx-violet"
          >
            <Queue size={16} weight="light" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Badge variant="secondary" aria-label={`${visibleTasks.length} tasks queued`}>
            <span className="font-dotmatrix tabular-nums">{visibleTasks.length}</span>
          </Badge>
          {visibleTasks.length > 1 ? (
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={clear}
              aria-label="Clear task queue"
              className="min-h-9 sm:min-h-6"
            >
              Clear
            </Button>
          ) : null}
        </div>
      </div>

      {visibleTasks.length > 0 ? (
        <ol className="flex flex-col gap-1.5">
          {visibleTasks.map((task, index) => {
            const priority = task.priority ? PRIORITY_META[task.priority] : undefined
            const titleNode = (
              <span className="truncate text-sm font-normal text-foreground">{task.title}</span>
            )
            return (
              <li
                key={task.id}
                data-task-id={task.id}
                className="flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl border border-border/25 bg-muted/25 px-3 py-2 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/40"
              >
                <span className="w-5 shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex min-w-0 flex-1 flex-col">
                  {onSelectTask ? (
                    <button
                      type="button"
                      onClick={() => onSelectTask(task)}
                      aria-label={task.title}
                      className="min-w-0 cursor-pointer rounded text-left outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {titleNode}
                    </button>
                  ) : (
                    titleNode
                  )}
                  {task.detail ? (
                    <span className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
                      {task.detail}
                    </span>
                  ) : null}
                </span>
                {task.assignee ? (
                  <>
                    <AgentMark name={task.assignee} size="sm" />
                    <span className="sr-only">Assigned to {task.assignee}</span>
                  </>
                ) : null}
                {priority ? (
                  <Badge variant="outline" className={cn("shrink-0 border-transparent", priority.className)}>
                    {priority.label}
                  </Badge>
                ) : null}
                {task.wait ? (
                  <span className="hidden shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums min-[420px]:block">
                    {task.wait}
                  </span>
                ) : null}
                <Button
                  type="button"
                  size="icon-xs"
                  variant="ghost"
                  onClick={() => remove(task)}
                  aria-label={`Remove ${task.title}`}
                  className="min-h-9 min-w-9 shrink-0 sm:min-h-6 sm:min-w-6"
                >
                  <X size={14} weight="light" aria-hidden />
                </Button>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="flex flex-col items-center gap-1.5 rounded-xl border border-dashed border-border/35 px-3 py-8 text-center">
          <CircleDashed size={20} weight="light" aria-hidden className="text-muted-foreground" />
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="text-xs font-normal text-muted-foreground">{emptyDetail}</p>
        </div>
      )}
    </section>
  )
}

export { TaskQueuePanel }
