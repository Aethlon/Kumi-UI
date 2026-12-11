import * as React from "react"
import {
  ArrowsCounterClockwiseIcon as ArrowsCounterClockwise,
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
  MinusIcon as Minus,
  PlusIcon as Plus,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { chartZoomVariants, type ChartZoomVariantProps } from "./chart-zoom.variants"
import type { ChartZoomProps } from "./chart-zoom.types"

const ZOOM_STEP = 0.5
const PAN_STEP = 0.25

function clampZoom(value: number, maxZoom: number) {
  if (!Number.isFinite(value)) return 1
  return Math.min(maxZoom, Math.max(1, Math.round(value * 2) / 2))
}

function ChartZoom({
  className,
  variant = "default",
  size = "md",
  data = [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 9, 13, 16, 12, 15, 18],
  labels,
  label = "Chart zoom",
  zoom: zoomProp,
  defaultZoom = 1,
  onZoomChange,
  maxZoom = 4,
  disabled = false,
  ...props
}: ChartZoomProps & ChartZoomVariantProps) {
  const values = React.useMemo(() => data.filter((value) => Number.isFinite(value)), [data])
  const [internalZoom, setInternalZoom] = React.useState(() => clampZoom(defaultZoom, maxZoom))
  const zoom = clampZoom(zoomProp ?? internalZoom, maxZoom)
  /* Pan is a 0..1 fraction of the overflow hidden beyond the viewport. */
  const [pan, setPan] = React.useState(0)

  const applyZoom = React.useCallback(
    (next: number) => {
      const clamped = clampZoom(next, maxZoom)
      if (zoomProp === undefined) setInternalZoom(clamped)
      onZoomChange?.(clamped)
      if (clamped <= 1) {
        setPan(0)
      } else {
        setPan((current) => Math.min(1, current))
      }
    },
    [maxZoom, onZoomChange, zoomProp],
  )

  const max = values.length ? Math.max(...values, 1) : 1
  const min = values.length ? Math.min(...values, 0) : 0
  const range = max - min || 1
  const visibleCount = Math.max(1, Math.ceil(values.length / zoom))
  const translatePct = zoom > 1 ? -(pan * (1 - 1 / zoom) * 100) : 0

  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    setMounted(true)
  }, [])

  const controlClass =
    "inline-flex size-11 items-center justify-center rounded-md text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none disabled:pointer-events-none disabled:opacity-40 disabled:active:scale-100"

  return (
    <div
      data-slot="chart-zoom"
      data-disabled={disabled || undefined}
      className={cn(chartZoomVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="text-sm text-muted-foreground">{label}</span>
        <span
          key={`${zoom}-${visibleCount}`}
          aria-live="polite"
          className="s02-pop-in font-dotmatrix text-xs text-foreground tabular-nums motion-reduce:animate-none"
        >
          {values.length === 0 ? "NO DATA" : `${zoom.toFixed(1)}× · ${visibleCount} OF ${values.length} PTS`}
        </span>
      </div>

      {values.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/40 px-3 py-6 text-center text-sm text-muted-foreground">
          No data to zoom yet.
        </p>
      ) : (
        <>
          <div
            role="img"
            aria-label={`${label}: ${values.length} bars at ${zoom.toFixed(1)} times zoom`}
            className="overflow-hidden rounded-lg border border-border/35 bg-muted/40"
          >
            <div
              data-chart-zoom-track=""
              className="flex h-36 items-end gap-1 px-2 pt-3 transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: `${zoom * 100}%`, transform: `translateX(${translatePct}%)` }}
            >
              {values.map((value, index) => (
                <div key={index} className="flex min-w-0 flex-1 flex-col items-center justify-end gap-1 self-stretch">
                  <div
                    title={`${labels?.[index] ?? index + 1}: ${value}`}
                    data-chart-zoom-bar={value}
                    className="w-full rounded-t-sm bg-brand transition-[height] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                    style={{
                      height: mounted ? `${18 + ((value - min) / range) * 78}%` : "0%",
                      opacity: 0.85,
                      transitionDelay: `${Math.min(index * 20, 240)}ms`,
                    }}
                  />
                  <span className="h-4 font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums">
                    {labels?.[index] ?? index + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1" role="group" aria-label="Zoom controls">
              <button
                type="button"
                aria-label="Zoom out"
                disabled={disabled || zoom <= 1}
                onClick={() => applyZoom(zoom - ZOOM_STEP)}
                className={controlClass}
              >
                <Minus size={16} weight="light" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                disabled={disabled || zoom >= maxZoom}
                onClick={() => applyZoom(zoom + ZOOM_STEP)}
                className={controlClass}
              >
                <Plus size={16} weight="light" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Reset zoom"
                disabled={disabled || (zoom <= 1 && pan === 0)}
                onClick={() => {
                  setPan(0)
                  applyZoom(1)
                }}
                className={controlClass}
              >
                <ArrowsCounterClockwise size={16} weight="light" aria-hidden="true" />
              </button>
            </div>

            {zoom > 1 ? (
              <div
                className="s02-pop-in flex items-center gap-1 motion-reduce:animate-none"
                role="group"
                aria-label="Pan controls"
              >
                <button
                  type="button"
                  aria-label="Pan left"
                  disabled={disabled || pan <= 0}
                  onClick={() => setPan((current) => Math.max(0, current - PAN_STEP))}
                  className={controlClass}
                >
                  <CaretLeft size={16} weight="light" aria-hidden="true" />
                </button>
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {`${Math.round(pan * 100)}%`}
                </span>
                <button
                  type="button"
                  aria-label="Pan right"
                  disabled={disabled || pan >= 1}
                  onClick={() => setPan((current) => Math.min(1, current + PAN_STEP))}
                  className={controlClass}
                >
                  <CaretRight size={16} weight="light" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">FIT</span>
            )}
          </div>
        </>
      )}
    </div>
  )
}

export { ChartZoom }
