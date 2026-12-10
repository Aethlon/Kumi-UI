import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"

import type { UploadProgressProps, UploadProgressStatus } from "./upload-progress.types"
import { uploadProgressVariants, type UploadProgressVariantProps } from "./upload-progress.variants"

const STATUS_LABEL: Record<UploadProgressStatus, string> = {
  idle: "Waiting",
  uploading: "Uploading",
  paused: "Paused",
  complete: "Complete",
  error: "Failed",
}

function clampPercent(value: number) {
  if (!Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
}

function UploadProgress({
  className,
  variant,
  size,
  value,
  title = "Uploading files",
  description,
  status,
  onCancel,
  cancelLabel = "Cancel upload",
  children,
  ...props
}: UploadProgressProps & UploadProgressVariantProps) {
  const percent = clampPercent(value)
  const resolvedStatus: UploadProgressStatus = status ?? (percent >= 100 ? "complete" : "uploading")
  const showCancel = onCancel !== undefined && resolvedStatus !== "complete" && resolvedStatus !== "error"

  return (
    <div
      data-slot="upload-progress"
      data-status={resolvedStatus}
      className={cn(uploadProgressVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2">
        <div className="grid min-w-0 flex-1 gap-0.5">
          <p className="truncate text-sm font-normal text-foreground">{title}</p>
          {description ? (
            <p className="truncate text-sm font-normal text-muted-foreground">{description}</p>
          ) : null}
        </div>
        <Badge
          variant={
            resolvedStatus === "complete"
              ? "default"
              : resolvedStatus === "error"
                ? "destructive"
                : "outline"
          }
          className="shrink-0"
        >
          <span className="font-dotmatrix">{STATUS_LABEL[resolvedStatus].toUpperCase()}</span>
        </Badge>
        <span className="shrink-0 pt-0.5 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {percent}%
        </span>
      </div>
      <Progress
        value={percent}
        aria-label={typeof title === "string" ? title : "Upload progress"}
        className="flex-col flex-nowrap gap-0"
      />
      {children || showCancel ? (
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {children ? <div className="min-w-0 flex-1">{children}</div> : null}
          {showCancel ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="ml-auto shrink-0"
              aria-label={cancelLabel}
              onClick={onCancel}
            >
              <XIcon data-icon="inline-start" aria-hidden="true" />
              Cancel
            </Button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}

export { UploadProgress }
