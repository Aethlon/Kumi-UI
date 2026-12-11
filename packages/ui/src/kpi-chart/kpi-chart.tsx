import * as React from "react"
import { TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

interface KpiPoint {
  label: string
  current: number
  previous: number
}

function KpiChart({
  title = "Completed runs",
  value = "14,820",
  delta = "+12.4%",
  points,
  className,
}: {
  title?: string
  value?: string
  delta?: string
  points: KpiPoint[]
  className?: string
}) {
  const [hoverIdx, setHoverIdx] = React.useState(points.length - 1)
  const [mounted, setMounted] = React.useState(false)
  const w = 360
  const h = 110
  const maxVal = Math.max(
    1,
    ...points.flatMap((p) => [p.current, p.previous]),
  )

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const coord = (idx: number, val: number) => ({
    x: points.length <= 1 ? 0 : (idx / (points.length - 1)) * w,
    y: h - 10 - (val / maxVal) * (h - 20),
  })

  const currentPath = points
    .map((p, i) => {
      const { x, y } = coord(i, p.current)
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(" ")

  const prevPath = points
    .map((p, i) => {
      const { x, y } = coord(i, p.previous)
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`
    })
    .join(" ")

  const activeIndex = Math.max(0, Math.min(hoverIdx, points.length - 1))
  const active = points[activeIndex] ?? points[points.length - 1]
  const activeCoord = active ? coord(activeIndex, active.current) : null
  const deltaDirection = delta.trim().startsWith("-")
    ? "down"
    : delta.trim().startsWith("+")
      ? "up"
      : "flat"

  const scrubToClientX = (clientX: number, rectLeft: number, rectWidth: number) => {
    if (points.length < 2) return
    const ratio = (clientX - rectLeft) / Math.max(1, rectWidth)
    setHoverIdx(Math.max(0, Math.min(points.length - 1, Math.round(ratio * (points.length - 1)))))
  }

  const onKeyDown = (event: React.KeyboardEvent<SVGSVGElement>) => {
    if (points.length < 2) return
    if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault()
      setHoverIdx((current) => Math.min(points.length - 1, Math.max(0, current) + 1))
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault()
      setHoverIdx((current) => Math.max(0, Math.min(points.length - 1, current) - 1))
    } else if (event.key === "Home") {
      event.preventDefault()
      setHoverIdx(0)
    } else if (event.key === "End") {
      event.preventDefault()
      setHoverIdx(points.length - 1)
    }
  }

  return (
    <section
      data-slot="kpi-chart"
      data-active-index={active ? activeIndex : undefined}
      data-mounted={mounted || undefined}
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-micro">{title}</p>
          <p className="mt-1 font-dotmatrix text-2xl text-foreground tabular-nums">
            <span
              key={active ? `${active.label}-${active.current}` : value}
              className="s02-pop-in inline-block motion-reduce:animate-none"
            >
              {active ? active.current.toLocaleString() : value}
            </span>
          </p>
        </div>
        <div className="text-right font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span className="inline-flex items-center gap-1 text-foreground">
            {deltaDirection === "up" ? (
              <>
                <span className="sr-only">increased </span>
                <TrendUp size={14} weight="light" aria-hidden className="text-rx-emerald" />
              </>
            ) : deltaDirection === "down" ? (
              <>
                <span className="sr-only">decreased </span>
                <TrendDown size={14} weight="light" aria-hidden className="text-rx-rose" />
              </>
            ) : (
              <span className="sr-only">unchanged </span>
            )}
            {delta}
          </span>
          {active ? <p>{active.label}</p> : null}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full touch-pan-y rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        role="slider"
        tabIndex={0}
        aria-label={`${title} scrubber`}
        aria-valuemin={0}
        aria-valuemax={Math.max(0, points.length - 1)}
        aria-valuenow={active ? activeIndex : undefined}
        aria-valuetext={active ? `${active.label}: ${active.current.toLocaleString()}` : undefined}
        onKeyDown={onKeyDown}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          scrubToClientX(e.clientX, rect.left, rect.width)
        }}
        onPointerDown={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          scrubToClientX(e.clientX, rect.left, rect.width)
        }}
      >
        <path
          d={prevPath}
          fill="none"
          stroke="var(--muted-foreground)"
          strokeOpacity={0.45}
          strokeDasharray="3 3"
          strokeWidth={1.3}
          style={{
            opacity: mounted ? 1 : 0,
            transition: "opacity 300ms var(--ease-smooth) 100ms",
          }}
          className="motion-reduce:transition-none"
        />
        <path
          d={currentPath}
          fill="none"
          stroke="var(--foreground)"
          strokeWidth={1.8}
          pathLength={1}
          strokeDasharray={1}
          strokeDashoffset={mounted ? 0 : 1}
          style={{ transition: "stroke-dashoffset 300ms var(--ease-smooth)" }}
          className="motion-reduce:transition-none"
        />
        {activeCoord ? (
          <>
            <line
              x1={activeCoord.x}
              y1={0}
              x2={activeCoord.x}
              y2={h}
              stroke="var(--border)"
            />
            <circle cx={activeCoord.x} cy={activeCoord.y} r={3.5} fill="var(--foreground)" />
          </>
        ) : null}
      </svg>
      <ul className="sr-only">
        {points.map((point) => (
          <li key={point.label}>
            {point.label}: current {point.current.toLocaleString()}, previous{" "}
            {point.previous.toLocaleString()}
          </li>
        ))}
      </ul>
    </section>
  )
}

export { KpiChart }
export type { KpiPoint }
