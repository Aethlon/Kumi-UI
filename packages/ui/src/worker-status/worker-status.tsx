import { cn } from "@kumi/utils"

import type { WorkerStatusProps } from "./worker-status.types"
import {
  workerStatusDotVariants,
  workerStatusVariants,
  type WorkerStatusValue,
  type WorkerStatusVariantProps,
} from "./worker-status.variants"

const DEFAULT_LABELS: Record<WorkerStatusValue, string> = {
  running: "Running",
  waiting: "Needs you",
  queued: "Queued",
  done: "Done",
  failed: "Failed",
  paused: "Paused",
  idle: "Idle",
  offline: "Offline",
}

function WorkerStatus({
  status = "idle",
  appearance,
  size,
  label,
  children,
  className,
  ...props
}: WorkerStatusProps & WorkerStatusVariantProps) {
  const resolved: WorkerStatusValue = status ?? "idle"
  const text = children ?? label ?? DEFAULT_LABELS[resolved]

  return (
    <span
      data-slot="worker-status"
      data-status={resolved}
      data-appearance={appearance ?? "pill"}
      className={cn(workerStatusVariants({ status: resolved, appearance, size }), className)}
      {...props}
    >
      {/* Keyed by status: a state change remounts the indicator so its
          entrance tween restarts cleanly. The dot keeps its own breathe loop. */}
      <span
        key={resolved}
        aria-hidden
        data-slot="worker-status-dot-wrap"
        className="inline-flex shrink-0 motion-safe:animate-[s02-check-pop_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
      >
        <span data-slot="worker-status-dot" className={workerStatusDotVariants({ status: resolved })} />
      </span>
      <span
        key={`label-${resolved}`}
        data-slot="worker-status-label"
        className="min-w-0 truncate motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
      >
        {text}
      </span>
    </span>
  )
}

export { WorkerStatus }
