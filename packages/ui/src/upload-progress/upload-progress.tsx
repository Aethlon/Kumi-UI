import * as React from "react"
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

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Success tick that draws itself (stroke-dashoffset, 250ms) when the upload
   completes. The end state is identical and instant under reduced motion
   (the global guard collapses the transition). */
function CompleteCheckDraw() {
  const [drawn, setDrawn] = React.useState(false)
  React.useEffect(() => {
    const timer = window.setTimeout(() => setDrawn(true), 16)
    return () => window.clearTimeout(timer)
  }, [])
  return (
    <svg
      data-slot="upload-progress-check"
      data-drawn={drawn || undefined}
      width="14"
      height="14"
      viewBox="0 0 14 14"
      aria-hidden="true"
      focusable="false"
      className="shrink-0 text-rx-emerald"
    >
      <path
        d="M2.5 7.5 L5.5 10.5 L11.5 3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 14,
          strokeDashoffset: drawn ? 0 : 14,
          transition: "stroke-dashoffset 250ms var(--ease-smooth)",
        }}
      />
    </svg>
  )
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

  // One error shake (≤4px, ~200ms) when the upload enters the error state.
  // Never loops; skipped under reduced motion (rose tone + label carry it).
  const [shakeX, setShakeX] = React.useState(0)
  const [shaking, setShaking] = React.useState(false)
  const prevStatus = React.useRef<UploadProgressStatus | undefined>(undefined)
  React.useEffect(() => {
    const enteredError = resolvedStatus === "error" && prevStatus.current !== "error"
    prevStatus.current = resolvedStatus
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
  }, [resolvedStatus])

  return (
    <div
      data-slot="upload-progress"
      data-status={resolvedStatus}
      data-shaking={shaking || undefined}
      style={{ transform: shakeX !== 0 ? `translateX(${shakeX}px)` : undefined }}
      className={cn(
        uploadProgressVariants({ variant, size }),
        "max-w-full transition-transform duration-50 ease-linear motion-reduce:transition-none",
        className,
      )}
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
          <span
            key={resolvedStatus}
            className="s02-pop-in inline-flex items-center gap-1 font-dotmatrix motion-reduce:animate-none"
          >
            {resolvedStatus === "complete" ? <CompleteCheckDraw /> : null}
            {STATUS_LABEL[resolvedStatus].toUpperCase()}
          </span>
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
              className="ml-auto min-h-11 shrink-0 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-8"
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
