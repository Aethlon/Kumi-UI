import { LayersIcon as Stack } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { queueViewVariants, type QueueViewVariantProps } from "./queue-view.variants"
import type { QueueViewProps, QueueViewStatus } from "./queue-view.types"

const STATUS_LABEL: Record<QueueViewStatus, string> = {
  running: "Running",
  paused: "Paused",
  backlogged: "Backlogged",
  idle: "Idle",
}

const STATUS_TONE: Record<QueueViewStatus, string> = {
  running: "text-rx-emerald",
  paused: "text-rx-amber",
  backlogged: "text-rx-rose",
  idle: "text-muted-foreground",
}

function QueueView({
  className,
  variant = "default",
  size = "md",
  title = "Queues",
  queues = [],
  onDrain,
  emptyLabel = "No queues",
  ...props
}: QueueViewProps & QueueViewVariantProps) {
  const totalDepth = queues.reduce((sum, queue) => sum + Math.max(0, queue.depth), 0)

  return (
    <div
      data-slot="queue-view"
      className={cn(queueViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex min-w-0 items-center gap-2 text-sm font-normal text-foreground">
          <Stack size={16} weight="light" aria-hidden="true" className="shrink-0 text-brand" />
          <span className="truncate">{title}</span>
        </p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {totalDepth} WAITING
        </p>
      </div>

      {queues.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-4 text-center text-sm text-muted-foreground">
          {emptyLabel}
        </p>
      ) : (
        <ul className="s02-list-in flex flex-col gap-2">
          {queues.map((queue) => {
            const status: QueueViewStatus =
              queue.status ?? (queue.depth > 0 ? "running" : "idle")
            const percent =
              queue.capacity !== undefined && queue.capacity > 0
                ? Math.min(100, Math.round((Math.max(0, queue.depth) / queue.capacity) * 100))
                : null
            const fill =
              percent === null
                ? ""
                : percent >= 90
                  ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
                  : percent >= 70
                    ? "[&_[data-slot=progress-indicator]]:bg-rx-amber"
                    : "[&_[data-slot=progress-indicator]]:bg-brand"
            return (
              <li
                key={queue.id}
                data-queue={queue.id}
                className="flex flex-col gap-2 rounded-lg border border-border/35 bg-muted/40 px-3 py-2.5"
              >
                <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="min-w-0 flex-1 truncate text-sm text-foreground">
                    {queue.name}
                  </span>
                  <Badge
                    variant="outline"
                    className={cn("font-dotmatrix text-xs", STATUS_TONE[status])}
                  >
                    {STATUS_LABEL[status]}
                  </Badge>
                  {onDrain ? (
                    <Button
                      type="button"
                      size="xs"
                      variant="ghost"
                      className="min-h-11 px-2.5"
                      disabled={queue.depth <= 0}
                      aria-label={`Drain ${queue.name}`}
                      onClick={() => onDrain(queue.id)}
                    >
                      Drain
                    </Button>
                  ) : null}
                </div>
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                  <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                    {queue.depth}
                    <span className="text-muted-foreground">
                      {queue.capacity !== undefined ? ` / ${queue.capacity} DEPTH` : " WAITING"}
                    </span>
                  </span>
                  {queue.throughputPerMin !== undefined ? (
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {queue.throughputPerMin}/MIN
                    </span>
                  ) : null}
                  {percent !== null ? (
                    <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {percent}%
                    </span>
                  ) : null}
                </div>
                {percent !== null ? (
                  <Progress
                    value={percent}
                    aria-label={`${queue.name} depth ${percent} percent`}
                    className={cn("motion-reduce:[&_[data-slot=progress-indicator]]:transition-none", fill)}
                  />
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { QueueView }
