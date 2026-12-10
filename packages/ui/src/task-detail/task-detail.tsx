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

const STATUS_LABEL: Record<TaskDetailStatus, string> = {
  todo: "To do",
  doing: "Doing",
  done: "Done",
  blocked: "Blocked",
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
        <Badge
          variant="outline"
          className={cn("shrink-0 font-dotmatrix text-[0.65rem]", STATUS_TONE[resolvedStatus])}
        >
          {STATUS_LABEL[resolvedStatus]}
        </Badge>
      </div>

      {meta ? <div className="border-t border-border/35 pt-3">{meta}</div> : null}
      {children}

      {actions ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
          {actions}
        </div>
      ) : onPrimaryAction || primaryActionLabel ? (
        <div className="flex flex-wrap items-center gap-2 border-t border-border/35 pt-3">
          <Button size="sm" onClick={onPrimaryAction} disabled={!onPrimaryAction}>
            {primaryActionLabel ?? "Mark done"}
          </Button>
        </div>
      ) : null}
    </section>
  )
}

export { TaskDetail }
