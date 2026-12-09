import * as React from "react"
import { cn } from "@kumi/utils"

interface BreakdownPeriod {
  id: string
  label: string
  total: string
  items: { name: string; value: number; formatted: string }[]
}

function CompactBreakdown({
  periods,
  title = "Cost split",
  className,
}: {
  periods: BreakdownPeriod[]
  title?: string
  className?: string
}) {
  const [periodId, setPeriodId] = React.useState(periods[0]?.id ?? "")
  const active = periods.find((p) => p.id === periodId) ?? periods[0]

  const sorted = React.useMemo(
    () => (active ? [...active.items].sort((a, b) => b.value - a.value) : []),
    [active],
  )
  const totalVal = Math.max(1, sorted.reduce((s, item) => s + item.value, 0))

  return (
    <section
      data-slot="compact-breakdown"
      aria-label={title}
      className={cn(
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <p className="text-micro">{title}</p>
          <p className="mt-1 font-dotmatrix text-xl text-foreground tabular-nums">
            {active?.total}
          </p>
        </div>
        <div className="inline-flex rounded-lg bg-muted/45 p-0.5">
          {periods.map((period) => (
            <button
              key={period.id}
              type="button"
              aria-pressed={period.id === active?.id}
              onClick={() => setPeriodId(period.id)}
              className={cn(
                "rounded-md px-2 py-0.5 font-dotmatrix text-[0.65rem] transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                period.id === active?.id
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex h-2 w-full overflow-hidden rounded-full bg-muted/45 gap-0.5">
        {sorted.map((item, idx) => (
          <div
            key={item.name}
            className="h-full bg-foreground transition-[width] duration-400 ease-[var(--ease-smooth)]"
            style={{
              width: `${(item.value / totalVal) * 100}%`,
              opacity: Math.max(0.25, 1 - idx * 0.25),
            }}
          />
        ))}
      </div>

      <ul className="grid gap-1.5">
        {sorted.map((item, idx) => (
          <li key={item.name} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-foreground">
              <span
                aria-hidden
                className="size-1.5 rounded-full bg-foreground"
                style={{ opacity: Math.max(0.25, 1 - idx * 0.25) }}
              />
              {item.name}
            </span>
            <span className="font-dotmatrix text-muted-foreground tabular-nums">
              {item.formatted}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { CompactBreakdown }
export type { BreakdownPeriod }
