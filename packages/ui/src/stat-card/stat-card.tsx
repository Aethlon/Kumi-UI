import { ArrowDownRight, ArrowUpRight } from "@phosphor-icons/react"
import { cn } from "@kumi/utils"

function StatCard({
  label,
  value,
  delta,
  trend = "up",
  points = [],
  href,
  className,
}: {
  label: string
  value: string
  delta?: string
  trend?: "up" | "down"
  points?: number[]
  href?: string
  className?: string
}) {
  const max = Math.max(1, ...points)
  const content = (
    <>
      <div className="flex items-start justify-between gap-2">
        <p className="text-micro">{label}</p>
        {delta ? (
          <span className="inline-flex items-center gap-0.5 rounded-md bg-muted/60 px-1.5 py-0.5 font-dotmatrix text-[0.65rem] text-foreground tabular-nums">
            {trend === "up" ? (
              <ArrowUpRight size={11} weight="light" aria-hidden />
            ) : (
              <ArrowDownRight size={11} weight="light" aria-hidden />
            )}
            {delta}
          </span>
        ) : null}
      </div>
      <div className="flex items-end justify-between gap-3">
        <p className="font-dotmatrix text-2xl text-foreground tabular-nums">{value}</p>
        {points.length > 0 ? (
          <div className="flex h-7 w-20 items-end gap-0.5" aria-hidden>
            {points.map((pt, idx) => (
              <span
                key={idx}
                className="flex-1 rounded-t-[1px] bg-foreground"
                style={{
                  height: `${Math.max(12, (pt / max) * 100)}%`,
                  opacity: idx === points.length - 1 ? 1 : 0.4,
                }}
              />
            ))}
          </div>
        ) : null}
      </div>
    </>
  )

  const cls = cn(
    "flex w-full max-w-xs flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] transition-transform duration-200 ease-[var(--ease-snappy)]",
    href && "hover:-translate-y-0.5 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
    className,
  )

  if (href) {
    return (
      <a data-slot="stat-card" href={href} className={cls}>
        {content}
      </a>
    )
  }

  return (
    <div data-slot="stat-card" className={cls}>
      {content}
    </div>
  )
}

export { StatCard }
