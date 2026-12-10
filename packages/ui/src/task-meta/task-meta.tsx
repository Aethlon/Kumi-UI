import { cn } from "@kumi/utils"

import { taskMetaVariants, type TaskMetaVariantProps } from "./task-meta.variants"
import type { TaskMetaProps } from "./task-meta.types"

/**
 * Dotmatrix metadata grid for a single task (id, assignee, due, …) rendered
 * as a definition list. Fields the caller omits are simply not rendered.
 * With no fields at all it collapses to a muted "No metadata" line.
 */
function TaskMeta({
  taskId,
  assignee,
  due,
  priority,
  status,
  created,
  items,
  variant,
  className,
}: TaskMetaProps & TaskMetaVariantProps) {
  const cells = [
    taskId ? { label: "ID", value: taskId } : null,
    assignee ? { label: "Assignee", value: assignee } : null,
    due ? { label: "Due", value: due } : null,
    priority ? { label: "Priority", value: priority } : null,
    status ? { label: "Status", value: status } : null,
    created ? { label: "Created", value: created } : null,
    ...(items ?? []),
  ].filter((cell): cell is { label: string; value: string } => cell !== null)

  return (
    <div
      data-slot="task-meta"
      className={cn(taskMetaVariants({ variant }), className)}
    >
      {cells.length > 0 ? (
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
          {cells.map((cell) => (
            <div key={`${cell.label}-${cell.value}`} className="flex min-w-0 flex-col gap-0.5">
              <dt className="truncate text-micro font-normal tracking-wide text-muted-foreground uppercase">
                {cell.label}
              </dt>
              <dd className="truncate font-dotmatrix text-sm text-foreground">{cell.value}</dd>
            </div>
          ))}
        </dl>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">No metadata</p>
      )}
    </div>
  )
}

export { TaskMeta }
