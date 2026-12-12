import * as React from "react"

import { CircleCheckIcon, WarningCircleIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { batchProgressCellVariants, batchProgressVariants, type BatchProgressVariantProps } from "./batch-progress.variants"
import type { BatchProgressItem, BatchProgressProps, BatchProgressStatus } from "./batch-progress.types"

const STATUS_TONE: Record<BatchProgressStatus, "running" | "done" | "failed" | "idle"> = {
  running: "running",
  done: "done",
  failed: "failed",
  idle: "idle",
}

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function BatchRow({
  item,
  cells,
  mounted,
}: {
  item: BatchProgressItem
  cells: number
  mounted: boolean
}) {
  const status = item.status ?? "idle"
  const total = Math.max(0, item.total)
  const current = clamp(item.current, 0, total)
  const filled = total > 0 ? Math.round((current / total) * cells) : 0

  return (
    <div data-slot-row={item.id}>
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 text-foreground">
          <span className="font-normal">{item.label}</span>{" "}
          <span className="font-normal text-muted-foreground tabular-nums">
            {current}/{total}
          </span>
        </p>
        {status === "done" ? (
          <p className="flex shrink-0 items-center gap-1.5 text-sm font-normal text-foreground/80">
            <CircleCheckIcon size={16} weight="fill" className="text-rx-emerald/70" aria-hidden />
            {item.elapsed ?? "Done"}
          </p>
        ) : status === "failed" ? (
          <p className="flex shrink-0 items-center gap-1.5 text-sm font-normal text-foreground/80">
            <WarningCircleIcon size={16} weight="fill" className="text-rx-rose/70" aria-hidden />
            {Math.max(0, total - current)} failed
          </p>
        ) : item.meta ? (
          <p className="shrink-0 text-sm font-normal text-muted-foreground">{item.meta}</p>
        ) : null}
      </div>

      <div
        role="progressbar"
        aria-label={item.label}
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-valuetext={`${current} of ${total}`}
        className="mt-3 grid grid-flow-col grid-rows-2 gap-[3px]"
        style={{
          gridTemplateColumns: `repeat(${cells}, minmax(0, 1fr))`,
          gridTemplateRows: "repeat(2, 4px)",
        }}
      >
        {Array.from({ length: cells * 2 }, (_, index) => {
          const column = Math.floor(index / 2)
          const isFilled = column < filled
          const tone =
            status === "running" && column === filled - 1 && filled > 0
              ? "running-front"
              : isFilled
                ? STATUS_TONE[status]
                : "track"
          const isRunningFilled = status === "running" && isFilled
          return (
            <span
              key={index}
              aria-hidden
              data-filled={isFilled || undefined}
              className={cn(
                batchProgressCellVariants({ tone }),
                mounted ? "opacity-100" : "opacity-0",
                isRunningFilled &&
                  "motion-safe:animate-[s02-breathe_1.6s_ease-in-out_infinite]",
              )}
              style={{
                transitionDelay: mounted ? `${Math.min(column * 6, 360)}ms` : undefined,
                animationDelay: isRunningFilled ? `${column * 55}ms` : undefined,
              }}
            />
          )
        })}
      </div>
    </div>
  )
}

function BatchProgress({
  items,
  cells = 96,
  className,
  variant,
  size,
  ...props
}: BatchProgressProps & BatchProgressVariantProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!items?.length) return null

  const columnCount = Math.max(8, Math.floor(cells))

  return (
    <div
      data-slot="batch-progress"
      className={cn(batchProgressVariants({ variant, size }), className)}
      {...props}
    >
      {items.map((item) => (
        <BatchRow key={item.id} item={item} cells={columnCount} mounted={mounted} />
      ))}
    </div>
  )
}

export { BatchProgress }
