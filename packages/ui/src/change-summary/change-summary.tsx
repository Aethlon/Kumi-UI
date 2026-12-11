import {
  ArrowDownRightIcon as ArrowDownRight,
  ArrowUpRightIcon as ArrowUpRight,
  MinusIcon as Minus,
} from "@kumi/icons"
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
      {rows.length === 0 ? (
        <p className="px-2 py-1.5 text-sm font-normal text-muted-foreground">No changes since last run.</p>
      ) : null}
      <ul
        key={rows.map((row) => `${row.label}:${row.value}:${row.delta}`).join("|")}
        className="s02-list-in grid gap-1"
      >
        {rows.map((row) => (
          <li
            key={row.label}
            data-direction={row.direction}
            className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/35 motion-reduce:transition-none"
          >
            <span className="truncate text-muted-foreground">{row.label}</span>
            <span className="flex shrink-0 items-center gap-2 font-dotmatrix text-xs tabular-nums">
              <span className="text-foreground">{row.value}</span>
              <span
                data-direction={row.direction}
                className="inline-flex items-center gap-0.5 rounded bg-muted/60 px-1.5 py-0.5 text-muted-foreground"
              >
                {row.direction === "up" ? (
                  <ArrowUpRight size={11} weight="light" aria-hidden />
                ) : row.direction === "down" ? (
                  <ArrowDownRight size={11} weight="light" aria-hidden />
                ) : (
                  <Minus size={11} weight="light" aria-hidden />
                )}
                <span className="sr-only">{row.direction === "flat" ? "unchanged" : `${row.direction} by `}</span>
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
