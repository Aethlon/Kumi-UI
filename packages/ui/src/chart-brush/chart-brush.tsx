import * as React from "react"
import { ArrowsCounterClockwiseIcon as ArrowsCounterClockwise } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { chartBrushVariants, type ChartBrushVariantProps } from "./chart-brush.variants"
import type { ChartBrushProps } from "./chart-brush.types"

function clampIndex(value: number, length: number) {
  if (!Number.isFinite(value)) return 0
  return Math.min(length - 1, Math.max(0, Math.round(value)))
}

type DragMode =
  | { type: "start" }
  | { type: "end" }
  | { type: "move"; startIndex: number; start: number; end: number }

function ChartBrush({
  className,
  variant = "default",
  size = "md",
  data = [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 9, 13, 16, 12, 15, 18, 14, 17, 12, 16],
  label = "Chart brush",
  brush: brushProp,
  defaultBrush,
  onBrushChange,
  disabled = false,
  ...props
}: ChartBrushProps & ChartBrushVariantProps) {
  const values = React.useMemo(
    () => data.filter((value) => Number.isFinite(value)),
    [data],
  )
  const length = values.length

  const clampBrush = React.useCallback(
    (next: readonly [number, number]): [number, number] => {
      if (length === 0) return [0, 0]
      let start = clampIndex(next[0], length)
      let end = clampIndex(next[1], length)
      if (start > end) [start, end] = [end, start]
      return [start, end]
    },
    [length],
  )

  const [internalBrush, setInternalBrush] = React.useState<[number, number]>(() =>
    clampBrush(defaultBrush ?? [Math.floor((length - 1) * 0.2), Math.floor((length - 1) * 0.65)]),
  )
  const brush = clampBrush(brushProp ?? internalBrush)
  const [start, end] = brush
  const trackRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef<DragMode | null>(null)

  const applyBrush = React.useCallback(
    (next: readonly [number, number]) => {
      const clamped = clampBrush(next)
      if (brushProp === undefined) setInternalBrush(clamped)
      onBrushChange?.(clamped, values.slice(clamped[0], clamped[1] + 1))
    },
    [brushProp, clampBrush, onBrushChange, values],
  )

  const fullBrush: [number, number] = [0, Math.max(0, length - 1)]
  const isFull = length > 0 && start === 0 && end === length - 1

  function fractionFromClientX(clientX: number) {
    const rect = trackRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return 0
    return Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
  }

  function indexFromClientX(clientX: number) {
    if (length <= 1) return 0
    return clampIndex(fractionFromClientX(clientX) * (length - 1), length)
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled || length === 0) return
    const target = event.target as HTMLElement
    const handle = target.closest<HTMLElement>("[data-brush-handle]")
    const index = indexFromClientX(event.clientX)
    if (handle?.dataset.brushHandle === "start") {
      dragRef.current = { type: "start" }
    } else if (handle?.dataset.brushHandle === "end") {
      dragRef.current = { type: "end" }
    } else if (index >= start && index <= end) {
      dragRef.current = { type: "move", startIndex: index, start, end }
    } else {
      const width = end - start
      const nextStart = clampIndex(index - Math.floor(width / 2), length)
      const nextEnd = clampIndex(nextStart + width, length)
      const shiftedStart = clampIndex(nextEnd - width, length)
      dragRef.current = { type: "move", startIndex: index, start: shiftedStart, end: nextEnd }
      applyBrush([shiftedStart, nextEnd])
    }
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      /* Pointer capture is a progressive enhancement; drag still works without it. */
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (disabled || length === 0 || !drag) return
    const index = indexFromClientX(event.clientX)
    if (drag.type === "start") {
      applyBrush([Math.min(index, end), end])
    } else if (drag.type === "end") {
      applyBrush([start, Math.max(index, start)])
    } else {
      const width = drag.end - drag.start
      const delta = index - drag.startIndex
      let nextStart = drag.start + delta
      let nextEnd = drag.end + delta
      if (nextStart < 0) {
        nextStart = 0
        nextEnd = width
      }
      if (nextEnd > length - 1) {
        nextEnd = length - 1
        nextStart = nextEnd - width
      }
      applyBrush([nextStart, nextEnd])
    }
  }

  function endDrag() {
    dragRef.current = null
  }

  function handleKeyDown(which: "start" | "end") {
    return (event: React.KeyboardEvent<HTMLDivElement>) => {
      if (disabled || length === 0) return
      const step = event.shiftKey ? 5 : 1
      let nextStart = start
      if (event.key === "ArrowLeft" || event.key === "ArrowDown") nextStart -= step
      else if (event.key === "ArrowRight" || event.key === "ArrowUp") nextStart += step
      else if (event.key === "Home") nextStart = 0
      else if (event.key === "End") nextStart = length - 1
      else return
      event.preventDefault()
      if (which === "start") {
        applyBrush([Math.min(clampIndex(nextStart, length), end), end])
      } else {
        const delta = nextStart - start
        applyBrush([start, Math.max(clampIndex(end + delta, length), start)])
      }
    }
  }

  const max = values.length ? Math.max(...values, 1) : 1
  const min = values.length ? Math.min(...values, 0) : 0
  const range = max - min || 1
  const barHeight = (value: number) => `${18 + ((value - min) / range) * 82}%`
  const leftPct = length <= 1 ? 0 : (start / (length - 1)) * 100
  const rightPct = length <= 1 ? 100 : (end / (length - 1)) * 100
  const selectedCount = length === 0 ? 0 : end - start + 1

  const handleClass =
    "absolute inset-y-0 z-10 flex min-h-11 w-11 -translate-x-1/2 cursor-ew-resize touch-none items-center justify-center rounded-md transition-[background-color] duration-150 ease-[var(--ease-snappy)] focus-visible:bg-accent focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent disabled:cursor-not-allowed motion-reduce:transition-none"

  return (
    <div
      data-slot="chart-brush"
      data-disabled={disabled || undefined}
      className={cn(chartBrushVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-foreground tabular-nums">
          {length === 0 ? "NO DATA" : `${start + 1}–${end + 1} · ${selectedCount} PTS`}
        </span>
      </div>

      {length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-6 text-center text-sm text-muted-foreground">
          No data to brush yet.
        </p>
      ) : (
        <>
          <div
            aria-hidden="true"
            className="flex h-20 items-end gap-px overflow-hidden rounded-lg border border-border/35 bg-muted/40 px-2 pt-2 pb-0 [animation:s02-fade-in_240ms_var(--ease-smooth)_both] motion-reduce:[animation:none]"
          >
            {values.map((value, index) => (
              <div
                key={index}
                data-brush-bar={index >= start && index <= end ? "selected" : undefined}
                className="min-w-px flex-1 rounded-t-sm bg-brand transition-opacity duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
                style={{
                  height: barHeight(value),
                  opacity: index >= start && index <= end ? 0.95 : 0.22,
                  transitionDelay: `${Math.min(index * 4, 120)}ms`,
                }}
              />
            ))}
          </div>

          <div
            ref={trackRef}
            data-brush-track=""
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            className={cn(
              "relative h-14 touch-none overflow-hidden rounded-lg border border-border/35 bg-muted/40 select-none",
              disabled && "pointer-events-none opacity-60",
            )}
          >
            <div aria-hidden="true" className="absolute inset-x-2 bottom-1 flex h-10 items-end gap-px">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="min-w-px flex-1 rounded-t-sm bg-brand"
                  style={{ height: barHeight(value), opacity: 0.45 }}
                />
              ))}
            </div>
            <div
              aria-hidden="true"
              data-brush-window=""
              className="absolute inset-y-0 border-x border-brand bg-brand/15"
              style={{ left: `${leftPct}%`, width: `${Math.max(2, rightPct - leftPct)}%` }}
            />
            <div
              role="slider"
              tabIndex={disabled ? -1 : 0}
              data-brush-handle="start"
              aria-label="Brush start"
              aria-valuemin={0}
              aria-valuemax={length - 1}
              aria-valuenow={start}
              aria-valuetext={`Point ${start + 1} of ${length}`}
              aria-disabled={disabled || undefined}
              onKeyDown={handleKeyDown("start")}
              className={handleClass}
              style={{ left: `${leftPct}%` }}
            >
              <span aria-hidden="true" className="h-8 w-1 rounded-full bg-brand" />
            </div>
            <div
              role="slider"
              tabIndex={disabled ? -1 : 0}
              data-brush-handle="end"
              aria-label="Brush end"
              aria-valuemin={0}
              aria-valuemax={length - 1}
              aria-valuenow={end}
              aria-valuetext={`Point ${end + 1} of ${length}`}
              aria-disabled={disabled || undefined}
              onKeyDown={handleKeyDown("end")}
              className={handleClass}
              style={{ left: `${rightPct}%` }}
            >
              <span aria-hidden="true" className="h-8 w-1 rounded-full bg-brand" />
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {`${values[start]} → ${values[end]}`}
            </span>
            <button
              type="button"
              disabled={disabled || isFull}
              onClick={() => applyBrush(fullBrush)}
              className="inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 py-1 text-sm text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none"
            >
              <ArrowsCounterClockwise size={16} weight="light" aria-hidden="true" />
              Reset
            </button>
          </div>
        </>
      )}
    </div>
  )
}

export { ChartBrush }
