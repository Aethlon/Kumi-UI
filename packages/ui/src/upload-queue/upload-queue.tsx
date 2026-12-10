import {
  ArrowCounterClockwise,
  File,
  FileImage,
  FilePdf,
  FileText,
  UploadSimple,
} from "@phosphor-icons/react"
import { XIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"

import type { UploadQueueItem, UploadQueueProps } from "./upload-queue.types"
import { uploadQueueVariants, type UploadQueueVariantProps } from "./upload-queue.variants"

const STATUS_LABEL: Record<NonNullable<UploadQueueItem["status"]>, string> = {
  queued: "Queued",
  uploading: "Uploading",
  paused: "Paused",
  complete: "Complete",
  error: "Failed",
}

function clampPercent(value: number | undefined) {
  if (value === undefined || !Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, Math.round(value)))
}

function formatSize(size: UploadQueueItem["size"]) {
  if (size === undefined) return undefined
  if (typeof size === "string") return size
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${trimFixed(size / 1024)} KB`
  return `${trimFixed(size / (1024 * 1024))} MB`
}

function trimFixed(value: number) {
  const fixed = value.toFixed(1)
  return fixed.endsWith(".0") ? fixed.slice(0, -2) : fixed
}

function FileGlyph({ name }: { name: string }) {
  const lower = name.toLowerCase()
  const common = { size: 18, weight: "light" as const, className: "shrink-0 text-muted-foreground", "aria-hidden": true }
  if (/\.(png|jpe?g|gif|webp|svg|avif)$/.test(lower)) return <FileImage {...common} />
  if (lower.endsWith(".pdf")) return <FilePdf {...common} />
  if (/\.(txt|md|json|csv|log)$/.test(lower)) return <FileText {...common} />
  return <File {...common} />
}

function UploadQueue({
  className,
  variant,
  size,
  items,
  onRemove,
  onCancel,
  onRetry,
  emptyLabel = "No files queued yet.",
  ...props
}: UploadQueueProps & UploadQueueVariantProps) {
  if (items.length === 0) {
    return (
      <div
        data-slot="upload-queue"
        className={cn(uploadQueueVariants({ variant, size }), className)}
        {...props}
      >
        <div className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-border/35 bg-muted/25 px-4 py-8 text-center">
          <UploadSimple size={20} weight="light" aria-hidden="true" className="text-muted-foreground" />
          <p className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
        </div>
      </div>
    )
  }

  return (
    <div
      data-slot="upload-queue"
      className={cn(uploadQueueVariants({ variant, size }), className)}
      {...props}
    >
      <ul className="grid min-w-0 gap-2">
        {items.map((item) => {
          const percent = clampPercent(item.progress)
          const status = item.status ?? (percent >= 100 ? "complete" : "queued")
          const sizeLabel = formatSize(item.size)
          const showProgress = status === "uploading" || status === "paused" || status === "queued"

          return (
            <li
              key={item.id}
              data-slot="upload-queue-item"
              data-status={status}
              className="grid min-w-0 gap-2 rounded-lg border border-border/35 bg-card px-3 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <FileGlyph name={item.name} />
                <div className="grid min-w-0 flex-1 gap-0.5">
                  <p className="truncate text-sm font-normal text-foreground">{item.name}</p>
                  <p className="truncate font-dotmatrix text-xs text-muted-foreground">
                    {[sizeLabel, item.detail, status === "error" ? item.error : undefined]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <Badge
                  variant={
                    status === "complete"
                      ? "default"
                      : status === "error"
                        ? "destructive"
                        : status === "uploading"
                          ? "secondary"
                          : "outline"
                  }
                  className="shrink-0"
                >
                  <span className="font-dotmatrix">{STATUS_LABEL[status].toUpperCase()}</span>
                </Badge>
                {(status === "uploading" || status === "paused") && onCancel ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Cancel upload of ${item.name}`}
                    onClick={() => onCancel(item)}
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                ) : null}
                {status !== "uploading" && onRemove ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Remove ${item.name} from queue`}
                    onClick={() => onRemove(item)}
                  >
                    <XIcon aria-hidden="true" />
                  </Button>
                ) : null}
                {(status === "error" || status === "paused") && onRetry ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-xs"
                    aria-label={`Retry upload of ${item.name}`}
                    onClick={() => onRetry(item)}
                  >
                    <ArrowCounterClockwise aria-hidden="true" />
                  </Button>
                ) : null}
              </div>
              {showProgress ? (
                <div className="flex min-w-0 items-center gap-2">
                  <Progress
                    value={percent}
                    aria-label={`Upload progress for ${item.name}`}
                    className="flex-1 flex-col flex-nowrap gap-0"
                  />
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {percent}%
                  </span>
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { UploadQueue }
