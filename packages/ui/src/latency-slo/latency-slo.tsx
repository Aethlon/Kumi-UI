import * as React from "react"

import { cn } from "@kumi/utils"

import { latencySloChartVariants, latencySloVariants, type LatencySloVariantProps } from "./latency-slo.variants"
import type { LatencySloProps } from "./latency-slo.types"

const CHART_W = 100
const CHART_H = 40
const PAD = 2

type Pt = { x: number; y: number }

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function xFor(index: number, count: number) {
  if (count <= 1) return 0
  return (index / (count - 1)) * CHART_W
}

function yFor(value: number, scaleMax: number) {
  if (scaleMax <= 0) return CHART_H - PAD
  return CHART_H - PAD - (clamp(value, 0, scaleMax) / scaleMax) * (CHART_H - PAD * 2)
}

/** Stepped vertices: horizontal to the next x, then vertical to the next y. */
function steppedPoints(series: number[], scaleMax: number): Pt[] {
  if (!series.length) return []
  if (series.length === 1) {
    const y = yFor(series[0], scaleMax)
    return [
      { x: 0, y },
      { x: CHART_W, y },
    ]
  }
  const points: Pt[] = [{ x: xFor(0, series.length), y: yFor(series[0], scaleMax) }]
  for (let index = 1; index < series.length; index += 1) {
    const x = xFor(index, series.length)
    points.push({ x, y: yFor(series[index - 1], scaleMax) })
    points.push({ x, y: yFor(series[index], scaleMax) })
  }
  return points
}

function pathFromPoints(points: Pt[]) {
  return points
    .map((point, index) => `${index === 0 ? "M" : "L"} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(" ")
}

function pointsLength(points: Pt[]) {
  let total = 0
  for (let index = 1; index < points.length; index += 1) {
    const prev = points[index - 1]
    const current = points[index]
    total += Math.hypot(current.x - prev.x, current.y - prev.y)
  }
  return total
}

interface BreachRun {
  start: number
  end: number
  d: string
}

/** Rose overlay runs: stepped sub-paths covering each run of periods above the SLO,
    including the vertical riser into the run and the drop out of it. */
function breachRuns(series: number[], sloMs: number, scaleMax: number): BreachRun[] {
  const runs: BreachRun[] = []
  const count = series.length
  if (!count) return runs

  const runPoints = (start: number, end: number): Pt[] => {
    if (count === 1) {
      const y = yFor(series[0], scaleMax)
      return [
        { x: 0, y },
        { x: CHART_W, y },
      ]
    }
    const points: Pt[] = []
    const push = (point: Pt) => {
      const last = points[points.length - 1]
      if (!last || last.x !== point.x || last.y !== point.y) points.push(point)
    }
    if (start > 0) push({ x: xFor(start, count), y: yFor(series[start - 1], scaleMax) })
    push({ x: xFor(start, count), y: yFor(series[start], scaleMax) })
    for (let index = start + 1; index <= end; index += 1) {
      push({ x: xFor(index, count), y: yFor(series[index - 1], scaleMax) })
      push({ x: xFor(index, count), y: yFor(series[index], scaleMax) })
    }
    if (end < count - 1) {
      push({ x: xFor(end + 1, count), y: yFor(series[end], scaleMax) })
      push({ x: xFor(end + 1, count), y: yFor(series[end + 1], scaleMax) })
    }
    return points
  }

  let start = -1
  for (let index = 0; index < count; index += 1) {
    const over = series[index] > sloMs
    if (over && start < 0) start = index
    if (start >= 0 && (!over || index === count - 1)) {
      const end = over ? index : index - 1
      runs.push({ start, end, d: pathFromPoints(runPoints(start, end)) })
      start = -1
    }
  }
  return runs
}

/** Measured path length, falling back to the geometric stepped length when the
    platform cannot measure (e.g. jsdom) so the draw-in still settles. */
function measurePath(element: SVGPathElement | null, fallback: number) {
  if (!element) return fallback
  try {
    const length = element.getTotalLength()
    return Number.isFinite(length) && length > 0 ? length : fallback
  } catch {
    return fallback
  }
}

function LatencySlo({
  label = "Latency, p95",
  value,
  unit = "ms",
  sloMs,
  p50,
  breaches,
  periods,
  seriesP95,
  seriesP50,
  formatMs,
  className,
  variant,
  size,
  ...props
}: LatencySloProps & LatencySloVariantProps) {
  const format = formatMs ?? ((n: number) => `${Math.round(n)}`)

  const totalPeriods = periods ?? Math.max(seriesP95.length, seriesP50.length)
  const pointCount = Math.max(seriesP95.length, seriesP50.length)
  const scaleMax = Math.max(1, sloMs * 1.15, ...seriesP95.map((v) => Math.max(0, v)), ...seriesP50.map((v) => Math.max(0, v)))

  const p95Points = steppedPoints(seriesP95, scaleMax)
  const p50Points = steppedPoints(seriesP50, scaleMax)
  const p95D = pathFromPoints(p95Points)
  const p50D = pathFromPoints(p50Points)
  const p95GeomLength = pointsLength(p95Points)
  const p50GeomLength = pointsLength(p50Points)
  const roseRuns = breachRuns(seriesP95, sloMs, scaleMax)

  const p95Ref = React.useRef<SVGPathElement | null>(null)
  const p50Ref = React.useRef<SVGPathElement | null>(null)
  const [drawn, setDrawn] = React.useState(false)
  const [lengths, setLengths] = React.useState({ p95: p95GeomLength, p50: p50GeomLength })
  const [hoverIndex, setHoverIndex] = React.useState<number | null>(null)

  /* Mount draw-in: measure each series path, hold its dashoffset at its full
     length for one frame, then release it so the line draws over 900ms. */
  React.useEffect(() => {
    setLengths({
      p95: measurePath(p95Ref.current, p95GeomLength),
      p50: measurePath(p50Ref.current, p50GeomLength),
    })
    const frame = requestAnimationFrame(() => setDrawn(true))
    return () => cancelAnimationFrame(frame)
  }, [p95D, p50D, p95GeomLength, p50GeomLength])

  const summary = `${label}: p95 ${format(value)}${unit}, p50 ${format(p50)}${unit}, SLO ${format(sloMs)}${unit}, over SLO in ${breaches} of ${totalPeriods} periods`
  const caption = `Over SLO in ${breaches} of ${totalPeriods} periods · p50 ${format(p50)}${unit}`
  const sloPct = clamp((Math.max(0, sloMs) / scaleMax) * 100, 0, 100)

  const activeIndex =
    hoverIndex !== null && pointCount > 0 ? clamp(hoverIndex, 0, pointCount - 1) : null
  const hoverPct = activeIndex !== null && pointCount > 1 ? (activeIndex / (pointCount - 1)) * 100 : 50
  const hoverP95 = activeIndex !== null ? seriesP95[activeIndex] : undefined
  const hoverP50 = activeIndex !== null ? seriesP50[activeIndex] : undefined
  const minutesAgo = activeIndex !== null ? Math.max(0, totalPeriods - activeIndex) : 0
  const timeLabel = minutesAgo === 0 ? "now" : `${minutesAgo}m ago`
  const tooltipShift = hoverPct < 18 ? "translateX(0)" : hoverPct > 82 ? "translateX(-100%)" : "translateX(-50%)"

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (pointCount === 1) {
      setHoverIndex(0)
      return
    }
    if (pointCount < 2) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (!rect.width) return
    const ratio = clamp((event.clientX - rect.left) / rect.width, 0, 1)
    setHoverIndex(Math.round(ratio * (pointCount - 1)))
  }

  const drawClass =
    "transition-[stroke-dashoffset] duration-[900ms] ease-[var(--ease-smooth)] motion-reduce:transition-none"

  return (
    <div data-slot="latency-slo" className={cn(latencySloVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-baseline justify-between gap-4">
        <p className="min-w-0 truncate font-normal text-foreground">{label}</p>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          SLO {format(sloMs)}
          {unit}
        </p>
      </div>

      <div className="flex items-baseline gap-1.5">
        <span
          className={cn(
            "font-normal leading-none text-foreground tabular-nums",
            size === "sm" ? "text-3xl" : "text-4xl",
          )}
        >
          {format(value)}
        </span>
        <span className="font-normal text-sm text-muted-foreground">{unit}</span>
      </div>

      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{caption}</p>

      <div
        data-chart
        data-active-index={activeIndex ?? undefined}
        className={cn(latencySloChartVariants({ size }))}
        onPointerMove={handlePointerMove}
        onPointerDown={handlePointerMove}
        onPointerLeave={() => setHoverIndex(null)}
      >
        <svg
          viewBox={`0 0 ${CHART_W} ${CHART_H}`}
          preserveAspectRatio="none"
          role="img"
          aria-label={summary}
          className="block h-full w-full overflow-visible"
        >
          {p50D ? (
            <path
              ref={p50Ref}
              data-series="p50"
              d={p50D}
              fill="none"
              stroke="var(--foreground)"
              strokeOpacity={0.45}
              strokeWidth={1.5}
              strokeDasharray={lengths.p50 || undefined}
              strokeDashoffset={drawn ? 0 : lengths.p50}
              vectorEffect="non-scaling-stroke"
              className={drawClass}
            />
          ) : null}
          {p95D ? (
            <path
              ref={p95Ref}
              data-series="p95"
              d={p95D}
              fill="none"
              stroke="var(--foreground)"
              strokeOpacity={0.7}
              strokeWidth={1.5}
              strokeDasharray={lengths.p95 || undefined}
              strokeDashoffset={drawn ? 0 : lengths.p95}
              vectorEffect="non-scaling-stroke"
              className={drawClass}
            />
          ) : null}
          {roseRuns.map((run) => (
            <path
              key={`${run.start}-${run.end}`}
              data-series="p95-breach"
              data-breach={`${run.start}-${run.end}`}
              d={run.d}
              fill="none"
              stroke="var(--rx-rose)"
              strokeWidth={1.5}
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={drawn ? 0 : 1}
              vectorEffect="non-scaling-stroke"
              className={drawClass}
            />
          ))}
        </svg>

        <div
          aria-hidden
          data-slo-line
          className="pointer-events-none absolute inset-x-0"
          style={{ bottom: `${sloPct}%` }}
        >
          <div className="border-t border-dashed border-foreground/35" />
          <span className="absolute top-0 right-0 -translate-y-full font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums">
            {format(sloMs)}
            {unit}
          </span>
        </div>

        {activeIndex !== null ? (
          <div
            aria-hidden
            data-crosshair
            className="pointer-events-none absolute inset-y-0 w-px bg-foreground/25 transition-[left] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            style={{ left: `${hoverPct}%` }}
          />
        ) : null}

        {activeIndex !== null ? (
          <div
            data-tooltip
            className="pointer-events-none absolute top-1 z-10 flex flex-col gap-0.5 rounded-md border border-border/35 bg-popover px-2 py-1.5 font-dotmatrix text-[0.625rem] text-popover-foreground tabular-nums shadow-[var(--shadow-surface)] transition-[opacity,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            style={{ left: `${hoverPct}%`, transform: tooltipShift }}
          >
            <span className="text-muted-foreground">{timeLabel}</span>
            {hoverP95 !== undefined ? (
              <span className={hoverP95 > sloMs ? "text-rx-rose" : "text-foreground"}>
                p95 {format(hoverP95)}
                {unit}
              </span>
            ) : null}
            {hoverP50 !== undefined ? (
              <span className="text-muted-foreground">
                p50 {format(hoverP50)}
                {unit}
              </span>
            ) : null}
          </div>
        ) : null}
      </div>

      {totalPeriods > 0 ? (
        <div
          aria-hidden
          className="flex items-center justify-between font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums"
        >
          <span>{totalPeriods}m ago</span>
          <span>now</span>
        </div>
      ) : null}
    </div>
  )
}

export { LatencySlo }
