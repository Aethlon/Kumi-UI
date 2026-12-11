import * as React from "react"
import { cn } from "@kumi/utils"

interface BreakdownPeriod {
  id: string
  label: string
  total: string
  items: { name: string; value: number; formatted: string }[]
}

const PALETTE = [
  "var(--brand)",
  "var(--rx-cyan)",
  "var(--rx-violet)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
  "var(--rx-orange)",
] as const

function colorFor(name: string, order: Map<string, number>) {
  const index = order.get(name) ?? 0
  return PALETTE[index % PALETTE.length]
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
  const [mounted, setMounted] = React.useState(false)
  const active = periods.find((p) => p.id === periodId) ?? periods[0]

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const sorted = React.useMemo(
    () => (active ? [...active.items].sort((a, b) => b.value - a.value) : []),
    [active],
  )
  const totalVal = Math.max(1, sorted.reduce((s, item) => s + item.value, 0))

  /* Colour follows the item name across periods, so a category keeps its hue
     when the period (and therefore the sort order) changes. The printed name
     and formatted value beside every segment carry the meaning in text too. */
  const colorOrder = React.useMemo(() => {
    const order = new Map<string, number>()
    for (const period of periods) {
      for (const item of period.items) {
        if (!order.has(item.name)) order.set(item.name, order.size)
      }
    }
    return order
  }, [periods])

  return (
    <section
      data-slot="compact-breakdown"
      aria-label={title}
      className={cn(
        "flex w-full max-w-sm flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="text-micro">{title}</p>
          <p
            key={active?.id ?? "empty"}
            className="s02-pop-in mt-1 font-dotmatrix text-xl text-foreground tabular-nums motion-reduce:animate-none"
          >
            {active?.total}
          </p>
        </div>
        <div className="inline-flex items-center rounded-lg bg-muted/45 p-0.5" role="group" aria-label="Period">
          {periods.map((period) => (
            <button
              key={period.id}
              type="button"
              aria-pressed={period.id === active?.id}
              onClick={() => setPeriodId(period.id)}
              className={cn(
                "inline-flex min-h-11 min-w-11 items-center justify-center rounded-md px-3 py-1 font-dotmatrix text-[0.65rem] transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none",
                period.id === active?.id
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:bg-accent/60 hover:text-foreground",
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
            data-breakdown-segment={item.name}
            className="h-full transition-[width] duration-400 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{
              width: mounted ? `${(item.value / totalVal) * 100}%` : "0%",
              backgroundColor: colorFor(item.name, colorOrder),
              transitionDelay: `${Math.min(idx * 40, 200)}ms`,
            }}
          />
        ))}
      </div>

      <ul className="grid gap-1.5">
        {sorted.map((item) => (
          <li key={item.name} className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-2 text-foreground">
              <span
                aria-hidden
                className="size-1.5 rounded-full"
                style={{ backgroundColor: colorFor(item.name, colorOrder) }}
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
