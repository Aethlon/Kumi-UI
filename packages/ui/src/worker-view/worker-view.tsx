import { RobotIcon as Robot } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Progress } from "../progress/progress"
import { workerViewVariants, type WorkerViewVariantProps } from "./worker-view.variants"
import type { WorkerViewProps, WorkerViewStatus } from "./worker-view.types"

const STATUS_LABEL: Record<WorkerViewStatus, string> = {
  online: "Online",
  busy: "Busy",
  idle: "Idle",
  offline: "Offline",
}

const STATUS_TONE: Record<WorkerViewStatus, string> = {
  online: "text-rx-emerald",
  busy: "text-brand",
  idle: "text-muted-foreground",
  offline: "text-rx-rose",
}

const STATUS_DOT: Record<WorkerViewStatus, string> = {
  online: "bg-rx-emerald",
  busy: "bg-brand",
  idle: "bg-muted-foreground",
  offline: "bg-rx-rose",
}

function WorkerView({
  className,
  variant = "default",
  size = "md",
  title = "Workers",
  workers = [],
  emptyLabel = "No workers",
  ...props
}: WorkerViewProps & WorkerViewVariantProps) {
  const onlineCount = workers.filter((worker) => (worker.status ?? "idle") !== "offline").length

  return (
    <div
      data-slot="worker-view"
      className={cn(workerViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Robot size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums" aria-live="polite">
          <span key={`${onlineCount}/${workers.length}`} className="s02-check-pop inline-block">
            {onlineCount}/{workers.length} ONLINE
          </span>
        </p>
      </div>

      {workers.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-2">
          {workers.map((worker) => {
            const status: WorkerViewStatus = worker.status ?? "idle"
            const load = Math.min(100, Math.max(0, Math.round(worker.load)))
            const fill =
              status === "offline"
                ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
                : load >= 90
                  ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
                  : load >= 70
                    ? "[&_[data-slot=progress-indicator]]:bg-rx-amber"
                    : "[&_[data-slot=progress-indicator]]:bg-brand"
            return (
              <li
                key={worker.id}
                data-worker={worker.id}
                data-status={status}
                className="flex flex-col gap-2 rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                      STATUS_DOT[status],
                      status === "busy" && "motion-safe:animate-pulse",
                    )}
                  />
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                    {worker.name}
                  </span>
                  {worker.role ? (
                    <span className="truncate text-xs text-muted-foreground">{worker.role}</span>
                  ) : null}
                  <Badge
                    key={status}
                    variant="outline"
                    className={cn("font-dotmatrix text-xs transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_TONE[status])}
                  >
                    <span className="s02-check-pop inline-block">{STATUS_LABEL[status]}</span>
                  </Badge>
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                    <span key={load} className="s02-check-pop inline-block">
                      LOAD {load}%
                    </span>
                  </span>
                  {worker.tasks !== undefined ? (
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {worker.tasks} TASKS
                    </span>
                  ) : null}
                </div>
                <Progress
                  value={load}
                  aria-label={`${worker.name} load ${load} percent`}
                  className={cn(
                    "motion-reduce:[&_[data-slot=progress-indicator]]:transition-none",
                    fill,
                  )}
                />
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { WorkerView }
