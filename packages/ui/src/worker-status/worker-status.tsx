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
      <span aria-hidden className={workerStatusDotVariants({ status: resolved })} />
      <span>{text}</span>
    </span>
  )
}

export { WorkerStatus }
