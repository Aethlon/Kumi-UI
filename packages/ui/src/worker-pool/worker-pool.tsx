import * as React from "react"

import { cn } from "@kumi/utils"

import { workerPoolVariants, type WorkerPoolVariantProps } from "./worker-pool.variants"
import type { WorkerPoolProps } from "./worker-pool.types"

/* viewBox 0 0 100 40, preserveAspectRatio="none": strokes stay
   non-scaling so the 1.5px line never fattens on wide cards. */
const W = 100
const H = 40
const TOP = 3
const BOTTOM = 37

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function pt(x: number, y: number) {
  return `${x.toFixed(2)} ${y.toFixed(2)}`
}

function fullText(count: number) {
  return count > 0
    ? `Pool full in ${count} period${count === 1 ? "" : "s"}`
    : "Pool never full in this range"
}

function WorkerPool({
  label = "Workers busy",
  busy,
  total,
  series,
  fullPeriods,
  windowMinutes = 60,
  formatValue,
  className,
  variant,
  size,
  ...props
}: WorkerPoolProps & WorkerPoolVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState<number | null>(null)

  React.useEffect(() => {
    const frame = requestAnimationFrame(() => setMounted(true))
    return () => cancelAnimationFrame(frame)
  }, [])

  if (!series?.length) return null

  const fmt = formatValue ?? ((n: number) => n.toLocaleString())
  const totalSafe = Math.max(0, Number.isFinite(total) ? total : 0)
  const denom = totalSafe > 0 ? totalSafe : 1
  const busyClamped = totalSafe > 0 ? clamp(Number.isFinite(busy) ? busy : 0, 0, totalSafe) : 0
  const windowSafe = Number.isFinite(windowMinutes) && windowMinutes >= 0 ? windowMinutes : 60

  const clampValue = (value: number) =>
    totalSafe > 0 ? clamp(Number.isFinite(value) ? value : 0, 0, totalSafe) : 0
  const values = series.map(clampValue)
  const n = values.length

  const xFor = (index: number) => (n <= 1 ? 50 : (index / (n - 1)) * W)
  const yFor = (value: number) => BOTTOM - (value / denom) * (BOTTOM - TOP)
  const ceilingY = yFor(clampValue(totalSafe))

  /* Stepped (step-after) polyline: horizontal to the next period, then vertical. */
  const linePath =
    n === 1
      ? `M${pt(0, yFor(values[0]))} L${pt(W, yFor(values[0]))}`
      : values
          .map((_, index) => {
            if (index === 0) return `M${pt(xFor(0), yFor(values[0]))}`
            return `L${pt(xFor(index), yFor(values[index - 1]))} L${pt(xFor(index), yFor(values[index]))}`
          })
          .join(" ")
  const areaPath = `${linePath} L${pt(W, H)} L${pt(0, H)} Z`

  /* Maximal runs at the ceiling. Each run becomes a rose sub-path that climbs
     into the plateau, runs along it, and drops at the next period — so even a
     single-period spike draws a visible rose segment. */
  const runs: { start: number; end: number }[] = []
  if (totalSafe > 0) {
    let start = -1
    values.forEach((value, index) => {
      if (value >= totalSafe) {
        if (start === -1) start = index
      } else if (start !== -1) {
        runs.push({ start, end: index - 1 })
        start = -1
      }
    })
    if (start !== -1) runs.push({ start, end: values.length - 1 })
  }

  const rosePath = (run: { start: number; end: number }) => {
    if (n === 1) return `M${pt(0, ceilingY)} L${pt(W, ceilingY)}`
    const points: [number, number][] = []
    if (run.start > 0) {
      points.push([xFor(run.start), yFor(values[run.start - 1])], [xFor(run.start), ceilingY])
    } else {
      points.push([xFor(run.start), ceilingY])
    }
    points.push([xFor(run.end), ceilingY])
    if (run.end < n - 1) {
      points.push([xFor(run.end + 1), ceilingY], [xFor(run.end + 1), yFor(values[run.end + 1])])
    }
    return points.map(([x, y], index) => `${index === 0 ? "M" : "L"}${pt(x, y)}`).join(" ")
  }

  const derivedFull = values.filter((value) => totalSafe > 0 && value >= totalSafe).length
  const fullCount =
    fullPeriods !== undefined && Number.isFinite(fullPeriods)
      ? Math.max(0, Math.round(fullPeriods))
      : derivedFull
  const caption = fullText(fullCount)
  const summary = `${label}: ${fmt(busyClamped)} of ${fmt(totalSafe)} busy, ${caption
    .charAt(0)
    .toLowerCase()}${caption.slice(1)}, ${n} periods over ${windowSafe}m`

  const safeActiveIndex =
    activeIndex !== null && n > 0 ? clamp(Math.round(activeIndex), 0, n - 1) : null
  const activeValue = safeActiveIndex !== null ? values[safeActiveIndex] : null
  const minutesAgo = (index: number) =>
    n <= 1 ? 0 : Math.round((1 - index / (n - 1)) * windowSafe)
  const tooltipText =
    safeActiveIndex !== null && activeValue !== null
      ? `${fmt(activeValue)} of ${fmt(totalSafe)} busy · ${minutesAgo(safeActiveIndex)}m ago`
      : null

  const scrubToClientX = (clientX: number, rectLeft: number, rectWidth: number) => {
    if (n <= 1) {
      if (n === 1) setActiveIndex(0)
      return
    }
    const ratio = (clientX - rectLeft) / Math.max(1, rectWidth)
    setActiveIndex(clamp(Math.round(ratio * (n - 1)), 0, n - 1))
  }

  const scrubFromEvent = (event: { clientX: number; currentTarget: HTMLElement }) => {
    const rect = event.currentTarget.getBoundingClientRect()
    scrubToClientX(event.clientX, rect.left, rect.width)
  }

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (n === 0) return
    const current = safeActiveIndex ?? n - 1
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault()
      setActiveIndex(Math.min(n - 1, current + 1))
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault()
      setActiveIndex(Math.max(0, current - 1))
    } else if (event.key === "Home") {
      event.preventDefault()
      setActiveIndex(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setActiveIndex(n - 1)
    }
  }

  const drawStyle: React.CSSProperties = {
    transition: "stroke-dashoffset 700ms var(--ease-smooth)",
  }

  return (
    <div
      data-slot="worker-pool"
      className={cn(workerPoolVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-baseline justify-between gap-4">
        <p className="min-w-0 truncate font-normal text-foreground">{label}</p>
        <p className="shrink-0 font-normal text-muted-foreground tabular-nums">
          of {fmt(totalSafe)}
        </p>
      </div>

      <p className="font-normal text-foreground tabular-nums">
        <span className={size === "sm" ? "text-3xl" : "text-4xl"}>{fmt(busyClamped)}</span>{" "}
        <span className="text-sm text-muted-foreground">/ {fmt(totalSafe)}</span>
      </p>

      <p className="font-normal text-sm text-muted-foreground">{caption}</p>

      <div
        data-slot="worker-pool-chart"
        data-active-index={safeActiveIndex ?? undefined}
        tabIndex={0}
        onMouseEnter={scrubFromEvent}
        onMouseOver={scrubFromEvent}
        onMouseMove={scrubFromEvent}
        onMouseLeave={() => setActiveIndex(null)}
        onPointerDown={scrubFromEvent}
        onPointerMove={scrubFromEvent}
        onPointerLeave={() => setActiveIndex(null)}
        onFocus={() => setActiveIndex((current) => current ?? n - 1)}
        onBlur={() => setActiveIndex(null)}
        onKeyDown={onKeyDown}
        className={cn(
          "relative w-full cursor-crosshair touch-pan-y outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
          size === "sm" ? "h-20" : "h-24",
        )}
      >
        <svg
          role="img"
          aria-label={summary}
          data-slot="worker-pool-svg"
          viewBox={`0 0 ${W} ${H}`}
          preserveAspectRatio="none"
          className="absolute inset-0 block h-full w-full"
        >
          {totalSafe > 0 ? (
            <line
              data-chart="ceiling"
              x1={0}
              y1={ceilingY}
              x2={W}
              y2={ceilingY}
              stroke="var(--foreground)"
              strokeOpacity={0.3}
              strokeWidth={1}
              strokeDasharray="3 3"
              vectorEffect="non-scaling-stroke"
            />
          ) : null}
          <path
            data-chart="area"
            d={areaPath}
            fill="var(--foreground)"
            fillOpacity={0.08}
            stroke="none"
            style={{ opacity: mounted ? 1 : 0, transition: "opacity 500ms var(--ease-smooth) 250ms" }}
            className="motion-reduce:transition-none"
          />
          <path
            data-chart="line"
            d={linePath}
            fill="none"
            stroke="var(--foreground)"
            strokeOpacity={0.8}
            strokeWidth={1.5}
            strokeLinejoin="miter"
            strokeLinecap="square"
            vectorEffect="non-scaling-stroke"
            pathLength={1}
            strokeDasharray={1}
            strokeDashoffset={mounted ? 0 : 1}
            style={drawStyle}
            className="motion-reduce:transition-none"
          />
          {runs.map((run, index) => (
            <path
              key={index}
              data-chart="plateau"
              d={rosePath(run)}
              fill="none"
              stroke="var(--rx-rose)"
              strokeWidth={1.5}
              strokeLinejoin="miter"
              strokeLinecap="square"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              strokeDasharray={1}
              strokeDashoffset={mounted ? 0 : 1}
              style={drawStyle}
              className="motion-reduce:transition-none"
            />
          ))}
        </svg>

        {runs.map((run, index) => (
          <React.Fragment key={index}>
            <span
              aria-hidden
              data-plateau-marker
              className="pointer-events-none absolute z-[1] size-[5px] -translate-x-1/2 -translate-y-1/2 bg-rx-rose"
              style={{ left: `${xFor(run.start)}%`, top: `${(ceilingY / H) * 100}%` }}
            />
            {run.end !== run.start ? (
              <span
                aria-hidden
                data-plateau-marker
                className="pointer-events-none absolute z-[1] size-[5px] -translate-x-1/2 -translate-y-1/2 bg-rx-rose"
                style={{ left: `${xFor(run.end)}%`, top: `${(ceilingY / H) * 100}%` }}
              />
            ) : null}
          </React.Fragment>
        ))}

        {safeActiveIndex !== null && activeValue !== null ? (
          <>
            <span
              aria-hidden
              className="pointer-events-none absolute top-0 bottom-0 z-[1] w-px bg-foreground/30"
              style={{ left: `${xFor(safeActiveIndex)}%` }}
            />
            <span
              aria-hidden
              className="pointer-events-none absolute z-[2] size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-background bg-foreground"
              style={{
                left: `${xFor(safeActiveIndex)}%`,
                top: `${(yFor(activeValue) / H) * 100}%`,
              }}
            />
          </>
        ) : null}

        {tooltipText ? (
          <span
            data-slot="worker-pool-tooltip"
            aria-live="polite"
            className="s02-pop-in pointer-events-none absolute top-1 z-10 -translate-x-1/2 rounded-md border border-border/35 bg-popover px-2 py-1 font-dotmatrix text-xs whitespace-nowrap text-popover-foreground tabular-nums shadow-[var(--shadow-surface)] motion-reduce:animate-none"
            style={{ left: `${clamp(xFor(safeActiveIndex ?? 0), 10, 90)}%` }}
          >
            {tooltipText}
          </span>
        ) : null}
      </div>

      <div
        aria-hidden
        className="flex items-center justify-between font-dotmatrix text-[0.625rem] text-muted-foreground tabular-nums"
      >
        <span>
          {windowSafe}m ago
        </span>
        <span>now</span>
      </div>
    </div>
  )
}

export { WorkerPool }
