import * as React from "react"
import { useLongPress } from "@kumi/hooks"
import {
  XIcon,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CheckIcon as Check,
  FileIcon as File,
  FileImageIcon as FileImage,
  FilePdfIcon as FilePdf,
  FileTextIcon as FileText,
  UploadSimpleIcon as UploadSimple,
} from "@kumi/icons"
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

const ACTION_BUTTON_CLASS =
  "min-h-11 min-w-11 shrink-0 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-0 sm:min-w-0"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

interface UploadQueueRowProps {
  item: UploadQueueItem
  revealed: boolean
  onReveal: (id: string | null) => void
  onRemove?: (item: UploadQueueItem) => void
  onCancel?: (item: UploadQueueItem) => void
  onRetry?: (item: UploadQueueItem) => void
}

function UploadQueueRow({ item, revealed, onReveal, onRemove, onCancel, onRetry }: UploadQueueRowProps) {
  const percent = clampPercent(item.progress)
  const status = item.status ?? (percent >= 100 ? "complete" : "queued")
  const sizeLabel = formatSize(item.size)
  const showProgress = status === "uploading" || status === "paused" || status === "queued"

  // Hold the row to reveal its actions — a shortcut only. The visible
  // Remove/Cancel/Retry buttons stay the primary controls, Shift+F10 on a
  // focused control inside the row reveals too, and Escape dismisses.
  // The hold itself never removes or cancels anything.
  const longPress = useLongPress({
    onLongPress: () => onReveal(item.id),
    disabled: !onRemove && !onCancel && !onRetry,
  })

  // One error shake (≤4px, ~200ms) when a row enters the error state. Never
  // loops; skipped entirely under reduced motion (rose tone + message carry it).
  const [shakeX, setShakeX] = React.useState(0)
  const [shaking, setShaking] = React.useState(false)
  const prevStatus = React.useRef<string | undefined>(undefined)
  React.useEffect(() => {
    const enteredError = status === "error" && prevStatus.current !== "error"
    prevStatus.current = status
    if (!enteredError || prefersReducedMotion()) return
    setShaking(true)
    const timers: number[] = []
    const steps: Array<[number, number]> = [
      [-4, 0],
      [3, 50],
      [-2, 100],
      [1, 150],
      [0, 200],
    ]
    for (const [offset, at] of steps) {
      timers.push(
        window.setTimeout(() => {
          setShakeX(offset)
          if (offset === 0) setShaking(false)
        }, at),
      )
    }
    return () => timers.forEach((timer) => window.clearTimeout(timer))
  }, [status])

  const revealedClass = revealed ? "bg-accent ring-2 ring-ring/50" : undefined

  return (
    <li
      data-slot="upload-queue-item"
      data-status={status}
      data-revealed={revealed || undefined}
      data-holding={longPress.pressing || undefined}
      data-shaking={shaking || undefined}
      {...longPress.handlers}
      onKeyDown={(event) => {
        longPress.handlers.onKeyDown(event)
        if ((event.shiftKey && event.key === "F10") || event.key === "ContextMenu") {
          longPress.handlers.onClickCapture({
            preventDefault() {},
            stopPropagation() {},
          } as unknown as React.MouseEvent)
        }
        if (event.key === "Escape") onReveal(null)
      }}
      style={{ transform: shakeX !== 0 ? `translateX(${shakeX}px)` : undefined }}
      className="s02-overlay-in relative grid min-w-0 gap-2 overflow-hidden rounded-lg border border-border/35 bg-card px-3 py-2.5 transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none motion-reduce:transition-none"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <FileGlyph name={item.name} />
        <div className="grid min-w-0 flex-1 gap-0.5">
          <p className="truncate text-sm font-normal text-foreground">{item.name}</p>
          <p className="truncate font-dotmatrix text-xs text-muted-foreground">
            {[sizeLabel, item.detail, status === "error" ? item.error : undefined]
              .filter(Boolean)
              .join(" · ")}
          </p>
          {revealed ? (
            <p
              role="status"
              data-slot="upload-queue-revealed-hint"
              className="s02-pop-in truncate text-xs font-normal text-rx-amber motion-reduce:animate-none"
            >
              Actions ready — use Remove, Cancel or Retry · Esc cancels
            </p>
          ) : null}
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
          <span key={status} className="s02-pop-in inline-flex items-center gap-1 font-dotmatrix motion-reduce:animate-none">
            {status === "complete" ? (
              <Check size={12} weight="light" aria-hidden className="s02-check-pop text-rx-emerald motion-reduce:animate-none" />
            ) : null}
            {STATUS_LABEL[status].toUpperCase()}
          </span>
        </Badge>
        {(status === "uploading" || status === "paused") && onCancel ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-xs"
            aria-label={`Cancel upload of ${item.name}`}
            onClick={() => onCancel(item)}
            className={cn(ACTION_BUTTON_CLASS, revealedClass)}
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
            onClick={() => {
              onReveal(null)
              onRemove(item)
            }}
            className={cn(ACTION_BUTTON_CLASS, revealedClass)}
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
            className={cn(ACTION_BUTTON_CLASS, revealedClass)}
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
      <span
        aria-hidden
        data-slot="upload-queue-hold"
        className="absolute bottom-0 left-2 h-0.5 rounded-full bg-brand transition-[width] ease-linear motion-reduce:transition-none"
        style={{
          width: longPress.pressing ? "calc(100% - 1rem)" : "0%",
          transitionDuration: longPress.pressing ? `${longPress.threshold}ms` : "120ms",
        }}
      />
    </li>
  )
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
  const [revealedId, setRevealedId] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (revealedId !== null && !items.some((item) => item.id === revealedId)) setRevealedId(null)
  }, [items, revealedId])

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
      className={cn(uploadQueueVariants({ variant, size }), "max-w-full", className)}
      {...props}
    >
      <ul className="grid min-w-0 gap-2">
        {items.map((item) => (
          <UploadQueueRow
            key={item.id}
            item={item}
            revealed={revealedId === item.id}
            onReveal={setRevealedId}
            onRemove={onRemove}
            onCancel={onCancel}
            onRetry={onRetry}
          />
        ))}
      </ul>
    </div>
  )
}

export { UploadQueue }
