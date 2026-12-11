import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  CircleCheckIcon as CheckCircle,
  Loader2Icon as CircleNotch,
  ClockIcon as Clock,
  TriangleAlertIcon as Warning,
  OctagonXIcon as XCircle,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { jobRowVariants, type JobRowVariantProps } from "./job-row.variants"
import type { JobRowProps, JobRowStatus } from "./job-row.types"

const STATUS_META: Record<JobRowStatus, { label: string; text: string }> = {
  running: { label: "Running", text: "text-brand" },
  success: { label: "Success", text: "text-rx-emerald" },
  failed: { label: "Failed", text: "text-rx-rose" },
  queued: { label: "Queued", text: "text-muted-foreground" },
  cancelled: { label: "Cancelled", text: "text-muted-foreground" },
}

function StatusIcon({ status }: { status: JobRowStatus }) {
  if (status === "success") return <CheckCircle size={16} weight="light" aria-hidden className="shrink-0 text-rx-emerald" />
  if (status === "running") {
    return (
      <CircleNotch
        size={16}
        weight="light"
        aria-hidden
        className="shrink-0 animate-spin text-brand motion-reduce:animate-none"
      />
    )
  }
  if (status === "failed") return <XCircle size={16} weight="light" aria-hidden className="shrink-0 text-rx-rose" />
  if (status === "cancelled") return <Warning size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
  return <Clock size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
}

function JobRow({
  name,
  jobId,
  status = "queued",
  duration,
  onRetry,
  onSelect,
  className,
  variant,
  size,
  ...props
}: JobRowProps & JobRowVariantProps) {
  const meta = STATUS_META[status]
  const showRetry = onRetry !== undefined && (status === "failed" || status === "cancelled")

  return (
    <div
      data-slot="job-row"
      data-status={status}
      tabIndex={onSelect ? 0 : undefined}
      className={cn(
        jobRowVariants({ variant, size }),
        onSelect &&
          "cursor-pointer outline-none focus-visible:bg-accent/70 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent",
        className,
      )}
      {...props}
      onClick={onSelect}
      onKeyDown={(event) => {
        props.onKeyDown?.(event)
        if (!onSelect) return
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault()
          onSelect()
        }
      }}
    >
      <span key={status} className="s02-pop-in inline-flex shrink-0 motion-reduce:animate-none">
        <StatusIcon status={status} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-normal text-foreground">{name}</p>
        {jobId ? (
          <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{jobId}</p>
        ) : null}
      </div>
      <Badge variant="outline" className="hidden h-5 shrink-0 rounded-md px-1.5 py-0 min-[420px]:inline-flex">
        <span
          key={status}
          className={cn(
            "s02-pop-in inline-block font-dotmatrix text-[0.65rem] leading-none motion-reduce:animate-none",
            meta.text,
          )}
        >
          {meta.label.toUpperCase()}
        </span>
      </Badge>
      {/* Text status for narrow widths where the badge hides: never colour alone. */}
      <span className="sr-only">{meta.label}</span>
      {duration ? (
        <span className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {duration}
        </span>
      ) : null}
      {showRetry ? (
        <Button
          type="button"
          size="icon-xs"
          variant="ghost"
          aria-label={`Retry ${name}`}
          onClick={(event) => {
            event.stopPropagation()
            onRetry?.()
          }}
          className="min-h-11 min-w-11 shrink-0"
        >
          <ArrowClockwise size={14} weight="light" aria-hidden />
        </Button>
      ) : null}
    </div>
  )
}

export { JobRow }
