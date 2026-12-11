import { cn } from "@kumi/utils"

import { chartTooltipVariants, type ChartTooltipVariantProps } from "./chart-tooltip.variants"
import type { ChartTooltipEntry, ChartTooltipProps } from "./chart-tooltip.types"

const DEFAULT_COLORS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
] as const

function ChartTooltip({
  label,
  entries,
  total,
  totalLabel = "Total",
  emptyLabel = "No data",
  className,
  variant,
  size,
  children,
  ...props
}: ChartTooltipProps & ChartTooltipVariantProps) {
  const resolvedEntries: ChartTooltipEntry[] = entries ?? []
  return (
    <div
      data-slot="chart-tooltip"
      data-open
      role="tooltip"
      aria-label={label ? `${label} tooltip` : "Chart values"}
      className={cn(
        chartTooltipVariants({ variant, size }),
        "data-open:s02-tooltip-in data-closed:s02-tooltip-out motion-reduce:animate-none",
        className,
      )}
      {...props}
    >
      {label ? (
        <p className="mb-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">{label.toUpperCase()}</p>
      ) : null}
      {resolvedEntries.length === 0 && !children ? (
        <p className="text-xs font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <ul
          key={resolvedEntries.map((entry) => `${entry.label}:${entry.value}`).join("|")}
          className="s02-list-in flex flex-col gap-1 motion-reduce:animate-none"
        >
          {resolvedEntries.map((entry, index) => (
            <li key={`${entry.label}-${index}`} className="flex items-center gap-2">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-[3px]"
                style={{ backgroundColor: entry.color ?? DEFAULT_COLORS[index % DEFAULT_COLORS.length] }}
              />
              <span className="min-w-0 flex-1 truncate text-sm font-normal">{entry.label}</span>
              <span className="font-dotmatrix text-sm tabular-nums">{entry.value}</span>
            </li>
          ))}
        </ul>
      )}
      {total !== undefined ? (
        <div className="mt-1.5 flex items-center justify-between gap-3 border-t border-border/35 pt-1.5">
          <span className="text-xs font-normal text-muted-foreground">{totalLabel}</span>
          <span
            key={String(total)}
            className="s02-pop-in font-dotmatrix text-sm tabular-nums motion-reduce:animate-none"
          >
            {total}
          </span>
        </div>
      ) : null}
      {children}
    </div>
  )
}

export { ChartTooltip }
