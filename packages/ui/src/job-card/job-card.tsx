import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  LayersIcon as Stack,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { ProgressIndicator, ProgressTrack } from "../progress/progress"
import { jobCardVariants, type JobCardVariantProps } from "./job-card.variants"
import type { JobCardProps, JobCardStatus } from "./job-card.types"

const STATUS_META: Record<JobCardStatus, { label: string; text: string; fill: string }> = {
  running: { label: "Running", text: "text-brand", fill: "bg-brand" },
  success: { label: "Success", text: "text-rx-emerald", fill: "bg-rx-emerald" },
  failed: { label: "Failed", text: "text-rx-rose", fill: "bg-rx-rose" },
  queued: { label: "Queued", text: "text-muted-foreground", fill: "bg-muted-foreground/60" },
  cancelled: { label: "Cancelled", text: "text-muted-foreground", fill: "bg-muted-foreground/60" },
}

function StatusIcon({ status }: { status: JobCardStatus }) {
  if (status === "success") return <CheckCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
  if (status === "running") {
    return (
      <CircleNotch
        size={18}
        weight="light"
        aria-hidden
        className="shrink-0 animate-spin text-brand motion-reduce:animate-none"
      />
    )
  }
  if (status === "failed") return <XCircle size={18} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
  if (status === "cancelled") return <Warning size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
  return <Clock size={18} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function JobCard({
  name = "Nightly warehouse import",
  jobId = "#J-4821",
  status = "running",
  duration = "04:12",
  startedAt = "08:31",
  progress = 62,
  detail = "Loading 18,240 of 29,400 rows",
  onRetry,
  onCancel,
  className,
  variant,
  size,
  ...props
}: JobCardProps & JobCardVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  const meta = STATUS_META[status]
  const percent = clampPercent(progress)
  const showProgress = status === "running"
  const showRetry = onRetry !== undefined && (status === "failed" || status === "cancelled")
  const showCancel = onCancel !== undefined && status === "running"

  return (
    <div data-slot="job-card" data-status={status} className={cn(jobCardVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-2.5">
          <Stack size={18} weight="light" aria-hidden className="mt-0.5 shrink-0 text-muted-foreground" />
          <div className="min-w-0">
            <p className="truncate text-sm font-normal text-foreground">{name}</p>
            <p className="mt-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              {jobId} · STARTED {startedAt}
            </p>
          </div>
        </div>
        <Badge variant="outline" className="h-5 shrink-0 rounded-md px-1.5 py-0">
          <span key={status} className="s02-pop-in inline-flex shrink-0 motion-reduce:animate-none">
            <StatusIcon status={status} />
          </span>
          <span key={`label-${status}`} className={cn("s02-pop-in inline-block font-dotmatrix text-[0.65rem] leading-none motion-reduce:animate-none", meta.text)}>
            {meta.label.toUpperCase()}
          </span>
        </Badge>
      </div>

      {showProgress ? (
        <ProgressPrimitive.Root
          value={mounted ? percent : 0}
          min={0}
          max={100}
          aria-label={`${name} progress`}
          aria-valuetext={`${percent}% complete`}
          className="w-full"
        >
          <ProgressTrack className="h-2">
            <ProgressIndicator className={cn(meta.fill, "motion-reduce:transition-none [&>span]:hidden")} />
          </ProgressTrack>
        </ProgressPrimitive.Root>
      ) : null}

      <div className="flex min-w-0 flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <p aria-live="polite" className="min-w-0 truncate text-xs font-normal text-muted-foreground">
          {detail}
          {showProgress ? (
            <span className="font-dotmatrix tabular-nums">
              {" · "}
              <span key={percent} className="s02-pop-in inline-block motion-reduce:animate-none">
                {percent}%
              </span>
            </span>
          ) : null}
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {duration}
        </p>
      </div>

      {showRetry || showCancel ? (
        <div className="flex flex-wrap items-center gap-2">
          {showRetry ? (
            <Button type="button" size="sm" variant="secondary" onClick={onRetry} className="min-h-11 gap-1.5">
              <ArrowClockwise size={14} weight="light" aria-hidden />
              Retry job
            </Button>
          ) : null}
          {showCancel ? (
            <Button type="button" size="sm" variant="ghost" className="min-h-11" onClick={onCancel}>
              Cancel job
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { JobCard }
