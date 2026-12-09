import * as React from "react"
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
  const w = 360
  const h = 110
  const maxVal = Math.max(
    1,
    ...points.flatMap((p) => [p.current, p.previous]),
  )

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

  const active = points[hoverIdx] ?? points[points.length - 1]
  const activeCoord = active ? coord(hoverIdx, active.current) : null

  return (
    <section
      data-slot="kpi-chart"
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
            {active ? active.current.toLocaleString() : value}
          </p>
        </div>
        <div className="text-right font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span className="text-foreground">{delta}</span>
          {active ? <p>{active.label}</p> : null}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="w-full"
        onMouseMove={(e) => {
          if (points.length < 2) return
          const rect = e.currentTarget.getBoundingClientRect()
          const ratio = (e.clientX - rect.left) / Math.max(1, rect.width)
          setHoverIdx(
            Math.max(0, Math.min(points.length - 1, Math.round(ratio * (points.length - 1)))),
          )
        }}
      >
        <path
          d={prevPath}
          fill="none"
          stroke="var(--muted-foreground)"
          strokeOpacity={0.45}
          strokeDasharray="3 3"
          strokeWidth={1.3}
        />
        <path d={currentPath} fill="none" stroke="var(--foreground)" strokeWidth={1.8} />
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
    </section>
  )
}

export { KpiChart }
export type { KpiPoint }
