import { ArrowDownRight, ArrowUpRight, Minus } from "@phosphor-icons/react"
import { cn } from "@kumi/utils"

interface ChangeSummaryRow {
  label: string
  value: string
  delta: string
  direction: "up" | "down" | "flat"
}

function ChangeSummary({
  rows,
  title = "Since last run",
  className,
}: {
  rows: ChangeSummaryRow[]
  title?: string
  className?: string
}) {
  return (
    <section
      data-slot="change-summary"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-2.5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <p className="text-micro">{title}</p>
      <ul className="grid gap-1">
        {rows.map((row) => (
          <li
            key={row.label}
            className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-muted/35"
          >
            <span className="truncate text-muted-foreground">{row.label}</span>
            <span className="flex shrink-0 items-center gap-2 font-dotmatrix text-xs tabular-nums">
              <span className="text-foreground">{row.value}</span>
              <span className="inline-flex items-center gap-0.5 rounded bg-muted/60 px-1.5 py-0.5 text-muted-foreground">
                {row.direction === "up" ? (
                  <ArrowUpRight size={11} weight="light" aria-hidden />
                ) : row.direction === "down" ? (
                  <ArrowDownRight size={11} weight="light" aria-hidden />
                ) : (
                  <Minus size={11} weight="light" aria-hidden />
                )}
                {row.delta}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export { ChangeSummary }
export type { ChangeSummaryRow }
