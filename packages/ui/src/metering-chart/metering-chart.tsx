import * as React from "react"
import { cn } from "@kumi/utils"

interface MeteringDay {
  label: string
  units: number
  live?: boolean
}

function MeteringChart({
  days: initialDays,
  unitLabel = "K TOKENS",
  title = "Metered usage",
  className,
}: {
  days: MeteringDay[]
  unitLabel?: string
  title?: string
  className?: string
}) {
  const [liveExtra, setLiveExtra] = React.useState(0)

  React.useEffect(() => {
    const timer = window.setInterval(() => {
      setLiveExtra((v) => (v >= 24 ? 0 : v + 3))
    }, 1200)
    return () => window.clearInterval(timer)
  }, [])

  const rows = initialDays.map((d) => ({
    ...d,
    units: d.live ? d.units + liveExtra : d.units,
  }))
  const total = rows.reduce((s, r) => s + r.units, 0)
  const maxUnits = Math.max(1, ...rows.map((r) => r.units))

  return (
    <section
      data-slot="metering-chart"
      aria-label={title}
      className={cn(
        "flex w-full max-w-lg flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div>
          <p className="text-micro">{title}</p>
          <p className="mt-1 font-dotmatrix text-xl text-foreground tabular-nums">
            {total.toLocaleString()}{" "}
            <span className="text-xs text-muted-foreground">{unitLabel}</span>
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-muted/60 px-2.5 py-1 font-dotmatrix text-[0.65rem] text-foreground">
          <span aria-hidden className="s02-breathe size-1.5 rounded-full bg-foreground" />
          REAL-TIME
        </span>
      </div>

      <div className="flex h-28 items-end gap-1.5 pt-2">
        {rows.map((day) => {
          const pct = Math.max(8, (day.units / maxUnits) * 100)
          return (
            <div key={day.label} className="flex h-full flex-1 flex-col items-center justify-end gap-1.5">
              <div className="flex w-full flex-1 items-end">
                <span
                  className={cn(
                    "w-full rounded-t-sm transition-[height] duration-500 ease-[var(--ease-smooth)]",
                    day.live
                      ? "bg-foreground shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_35%,transparent)]"
                      : "bg-foreground/35",
                  )}
                  style={{ height: `${pct}%` }}
                />
              </div>
              <span className="font-dotmatrix text-[0.6rem] text-muted-foreground">
                {day.label}
              </span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export { MeteringChart }
export type { MeteringDay }
