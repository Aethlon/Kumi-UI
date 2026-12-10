import type * as React from "react"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { taskDetailVariants, type TaskDetailVariantProps } from "./task-detail.variants"
import type { TaskDetailProps, TaskDetailStatus } from "./task-detail.types"

const STATUS_TONE: Record<TaskDetailStatus, string> = {
  todo: "text-muted-foreground",
  doing: "text-rx-sky",
  done: "text-rx-emerald",
  blocked: "text-rx-amber",
}

const STATUS_DOT: Record<TaskDetailStatus, string> = {
  todo: "bg-muted-foreground/50",
  doing: "bg-rx-sky",
  done: "bg-rx-emerald",
  blocked: "bg-rx-amber",
}

const STATUS_LABEL: Record<TaskDetailStatus, string> = {
  todo: "To do",
  doing: "Doing",
  done: "Done",
  blocked: "Blocked",
}

/* A keyed status pill remounts on change, so the new tone settles in with a
   short eased tween instead of snapping; reduced motion keeps the end state. */
const PILL_MOTION =
  "transition-colors duration-200 motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none motion-reduce:transition-none"

/* Inline reveal: the row is always mounted and animates between 0fr and 1fr
   (plus opacity) from its open state, so entering and leaving both tween. */
function Reveal({
  open,
  children,
  className,
}: {
  open: boolean
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-reveal={open ? "open" : "closed"}
      aria-hidden={!open}
      inert={!open}
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
        className,
      )}
    >
      <div className="min-h-0 overflow-hidden">{children}</div>
    </div>
  )
}

/**
 * Single-task detail panel: title with status pill, description, a metadata
 * slot (compose `<TaskMeta variant="plain" />` here), and an action row.
 * Pass custom `actions`, or let the built-in primary action render from
 * `primaryActionLabel` + `onPrimaryAction`.
 */
function TaskDetail({
  title,
  description,
  status,
  taskId,
  meta,
  actions,
  primaryActionLabel,
  onPrimaryAction,
  children,
  variant,
  className,
}: TaskDetailProps & TaskDetailVariantProps) {
  const resolvedStatus: TaskDetailStatus = status ?? "todo"
  const hasActions = Boolean(actions) || Boolean(onPrimaryAction || primaryActionLabel)

  return (
    <section
      data-slot="task-detail"
      aria-label={title}
      className={cn(taskDetailVariants({ variant }), className)}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="text-base font-normal text-foreground">{title}</h3>
            {taskId ? (
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {taskId}
              </span>
            ) : null}
          </div>
          {description ? (
            <p className="mt-1 text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <span aria-live="polite" className="shrink-0">
          <Badge
            key={resolvedStatus}
            data-status={resolvedStatus}
            variant="outline"
            className={cn("gap-1.5 font-dotmatrix text-[0.65rem]", STATUS_TONE[resolvedStatus], PILL_MOTION)}
          >
            <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full", STATUS_DOT[resolvedStatus])} />
            {STATUS_LABEL[resolvedStatus]}
          </Badge>
        </span>
      </div>

      <Reveal open={Boolean(meta)}>
        <div className="border-t border-border/35 pt-3">{meta}</div>
      </Reveal>

      {children}

      <Reveal open={hasActions}>
        {actions ? (
          <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
            {actions}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
            <Button
              size="sm"
              onClick={onPrimaryAction}
              disabled={!onPrimaryAction}
              className="min-h-11 active:scale-[0.98] sm:min-h-7"
            >
              {primaryActionLabel ?? "Mark done"}
            </Button>
          </div>
        )}
      </Reveal>
    </section>
  )
}

export { TaskDetail }
