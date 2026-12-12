import * as React from "react"

import { cn } from "@kumi/utils"

import {
  latencyStripCellVariants,
  latencyStripTrackVariants,
  latencyStripVariants,
  type LatencyStripCellVariantProps,
  type LatencyStripVariantProps,
} from "./latency-strip.variants"
import type { LatencyPoint, LatencyStripProps, LatencyTone } from "./latency-strip.types"

function clampMs(point: LatencyPoint) {
  return Math.max(0, point.ms)
}

/** Nearest-rank percentile over ascending values; `null` when empty. */
function percentile(sorted: number[], p: number) {
  if (!sorted.length) return null
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil((p / 100) * sorted.length) - 1))
  return sorted[index]
}

function toneFor(ms: number, fast: number, slow: number): LatencyTone {
  if (ms <= fast) return "fast"
  if (ms <= fast * 2.5) return "sky"
  if (ms <= slow) return "amber"
  return "rose"
}

function LatencyStrip({
  points,
  label = "Latency",
  unit = "ms",
  thresholds,
  showPercentiles = true,
  className,
  variant,
  size,
  ...props
}: LatencyStripProps & LatencyStripVariantProps) {
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!points?.length) return null

  const fast = thresholds?.fast ?? 200
  const slow = thresholds?.slow ?? 1000
  const values = points.map(clampMs)
  const sorted = [...values].sort((a, b) => a - b)
  const min = sorted[0]
  const max = sorted[sorted.length - 1]
  const scaleMax = Math.max(max, slow * 1.2, 1)
  const p50 = percentile(sorted, 50) ?? min
  const p95 = percentile(sorted, 95) ?? min
  const maxDots = size === "sm" ? 10 : 14
  const summary = `${label}: p50 ${Math.round(p50)}${unit}, p95 ${Math.round(p95)}${unit}, min ${Math.round(min)}${unit}, max ${Math.round(max)}${unit}, ${points.length} points`

  const markers: { name: "p50" | "p95"; value: number; lineClass: string; labelClass: string }[] = showPercentiles
    ? [
        { name: "p50", value: p50, lineClass: "border-foreground/40", labelClass: "text-muted-foreground" },
        { name: "p95", value: p95, lineClass: "border-rx-amber/70", labelClass: "text-rx-amber" },
      ]
    : []

  return (
    <div
      data-slot="latency-strip"
      className={cn(latencyStripVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-baseline justify-between gap-4">
        <p className="min-w-0 truncate font-normal text-foreground">{label}</p>
        {showPercentiles ? (
          <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            p50 {Math.round(p50)}
            {unit} · p95 {Math.round(p95)}
            {unit}
          </p>
        ) : null}
      </div>

      <div
        role="img"
        aria-label={summary}
        className={cn(latencyStripTrackVariants({ size }), "flex items-stretch gap-[2px]")}
      >
        <div aria-hidden className="flex flex-1 items-stretch gap-[2px]">
          {points.map((point, index) => {
            const ms = clampMs(point)
            const tone = toneFor(ms, fast, slow)
            const isPeak = ms === max && max > 0
            const filled = ms > 0 ? Math.max(1, Math.round((ms / scaleMax) * maxDots)) : 0
            const topTone: NonNullable<LatencyStripCellVariantProps["tone"]> =
              isPeak || tone === "rose" ? (`${tone}-peak` as const) : tone
            return (
              <div
                key={point.id}
                data-slot-column={point.id}
                data-tone={tone}
                data-peak={isPeak || undefined}
                className={cn(
                  "flex flex-1 flex-col justify-end gap-[2px] transition-[opacity] duration-300 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  mounted ? "opacity-100" : "opacity-0",
                )}
                style={{ transitionDelay: mounted ? `${Math.min(index * 8, 360)}ms` : undefined }}
              >
                {Array.from({ length: filled }, (_, dot) => (
                  <span
                    key={dot}
                    data-tone={tone}
                    className={cn(
                      latencyStripCellVariants({ tone: dot === filled - 1 ? topTone : tone }),
                    )}
                  />
                ))}
              </div>
            )
          })}
        </div>

        {markers.map((marker) => (
          <div
            key={marker.name}
            aria-hidden
            data-percentile={marker.name}
            className="pointer-events-none absolute inset-x-0"
            style={{ bottom: `${Math.min(100, Math.max(0, (marker.value / scaleMax) * 100))}%` }}
          >
            <div className={cn("border-t border-dashed", marker.lineClass)} />
            <span
              className={cn(
                "absolute top-0 right-0 -translate-y-full font-dotmatrix text-[0.625rem] tabular-nums",
                marker.labelClass,
              )}
            >
              {marker.name} {Math.round(marker.value)}
              {unit}
            </span>
          </div>
        ))}
      </div>

      <div
        aria-hidden
        className="flex items-center justify-between font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums"
      >
        <span>
          MIN {Math.round(min)}
          {unit}
        </span>
        <span>
          MAX {Math.round(max)}
          {unit}
        </span>
      </div>
    </div>
  )
}

export { LatencyStrip }
