import * as React from "react"
import { CircleDashedIcon as CircleDashed, QueueIcon as Queue, XIcon as X } from "@kumi/icons"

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

/* Exit choreography: a removed row fades and slides out (accelerating
   --ease-exit) before it unmounts; reduced motion skips the wait entirely. */
const EXIT_MS = 200

const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

interface ExitEntry {
  task: QueuedTask
  index: number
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
  const uncontrolled = onRemove === undefined && onClear === undefined
  const [dismissedIds, setDismissedIds] = React.useState<ReadonlySet<string>>(new Set())
  const [leaving, setLeaving] = React.useState<ExitEntry[]>([])
  const timers = React.useRef<Map<string, number>>(new Map())

  React.useEffect(() => {
    const pending = timers.current
    return () => {
      for (const timer of pending.values()) window.clearTimeout(timer)
      pending.clear()
    }
  }, [])

  /* Merge live tasks with rows that are mid-exit so the list keeps their slot
     until the leave tween finishes (presence before unmount). */
  const rows = React.useMemo(() => {
    const base = uncontrolled ? tasks.filter((task) => !dismissedIds.has(task.id)) : tasks
    const present = new Set(base.map((task) => task.id))
    const exits = leaving
      .filter((entry) => !present.has(entry.task.id))
      .sort((a, b) => a.index - b.index)
    const merged: { task: QueuedTask; leaving: boolean }[] = []
    let cursor = 0
    while (cursor < base.length || exits.length > 0) {
      const next = exits[0]
      if (next && next.index <= merged.length) {
        merged.push({ task: next.task, leaving: true })
        exits.shift()
      } else if (cursor < base.length) {
        merged.push({ task: base[cursor], leaving: false })
        cursor += 1
      } else {
        const entry = exits.shift()
        if (entry) merged.push({ task: entry.task, leaving: true })
      }
    }
    return merged
  }, [dismissedIds, leaving, tasks, uncontrolled])

  const activeCount = rows.filter((row) => !row.leaving).length

  function startExit(entries: ExitEntry[]) {
    if (entries.length === 0 || prefersReducedMotion()) return
    setLeaving((current) => [
      ...current,
      ...entries.filter((entry) => !current.some((item) => item.task.id === entry.task.id)),
    ])
    for (const { task } of entries) {
      if (timers.current.has(task.id)) continue
      const timer = window.setTimeout(() => {
        timers.current.delete(task.id)
        setLeaving((current) => current.filter((entry) => entry.task.id !== task.id))
      }, EXIT_MS)
      timers.current.set(task.id, timer)
    }
  }

  function remove(task: QueuedTask) {
    const index = tasks.findIndex((item) => item.id === task.id)
    onRemove?.(task)
    if (uncontrolled) setDismissedIds((current) => new Set(current).add(task.id))
    startExit([{ task, index: index < 0 ? tasks.length : index }])
  }

  function clear() {
    const entries = rows
      .filter((row) => !row.leaving)
      .map((row) => ({ task: row.task, index: tasks.findIndex((item) => item.id === row.task.id) }))
    onClear?.()
    if (uncontrolled) {
      setDismissedIds((current) => new Set([...current, ...entries.map((entry) => entry.task.id)]))
    }
    startExit(entries)
  }

  return (
    <section
      data-slot="task-queue-panel"
      aria-label={title}
      data-queued={activeCount}
      className={cn(taskQueuePanelVariants({ variant }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/25 pb-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden
            className="grid size-8 shrink-0 place-items-center rounded-lg border border-border/35 bg-muted/45 text-rx-violet transition-colors duration-200"
          >
            <Queue size={16} weight="light" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
            <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <Badge variant="secondary" aria-label={`${activeCount} tasks queued`} aria-live="polite">
            <span key={activeCount} className={ROLL}>
              {activeCount}
            </span>
          </Badge>
          {rows.length > 1 ? (
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={clear}
              aria-label="Clear task queue"
              className="s02-pop-in min-h-11 motion-reduce:animate-none sm:min-h-6"
            >
              Clear
            </Button>
          ) : null}
        </div>
      </div>

      {rows.length > 0 ? (
        <ol className="s02-list-in flex flex-col gap-1.5">
          {rows.map((row, index) => {
            const { task, leaving: isLeaving } = row
            const priority = task.priority ? PRIORITY_META[task.priority] : undefined
            const titleNode = (
              <span className="truncate text-sm font-normal text-foreground">{task.title}</span>
            )
            return (
              <li
                key={task.id}
                data-task-id={task.id}
                data-leaving={isLeaving || undefined}
                aria-hidden={isLeaving || undefined}
                inert={isLeaving || undefined}
                className={cn(
                  "flex min-h-11 min-w-0 items-center gap-2.5 rounded-xl border border-border/25 bg-muted/25 px-3 py-2 transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/40",
                  isLeaving &&
                    "pointer-events-none -translate-x-1.5 opacity-0 ease-[var(--ease-exit)]",
                )}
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
                      className="relative min-w-0 cursor-pointer rounded text-left outline-none transition-opacity duration-150 ease-[var(--ease-snappy)] after:absolute after:inset-x-0 after:-inset-y-3 focus-visible:ring-3 focus-visible:ring-ring/50 active:opacity-70 motion-reduce:transition-none"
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
                  className="min-h-11 min-w-11 shrink-0 sm:min-h-6 sm:min-w-6"
                >
                  <X size={14} weight="light" aria-hidden />
                </Button>
              </li>
            )
          })}
        </ol>
      ) : (
        <div className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none flex flex-col items-center gap-1.5 rounded-xl border border-dashed border-border/35 px-3 py-8 text-center">
          <CircleDashed size={20} weight="light" aria-hidden className="text-muted-foreground" />
          <p className="text-sm font-normal text-foreground">{emptyTitle}</p>
          <p className="text-xs font-normal text-muted-foreground">{emptyDetail}</p>
        </div>
      )}
    </section>
  )
}

export { TaskQueuePanel }
