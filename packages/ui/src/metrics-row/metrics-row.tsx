import { TrendDownIcon as TrendDown, TrendUpIcon as TrendUp } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { metricsRowVariants, type MetricsRowVariantProps } from "./metrics-row.variants"
import type { MetricsRowItem, MetricsRowProps, MetricsRowStatus } from "./metrics-row.types"

const STATUS_META: Record<MetricsRowStatus, { dot: string; label: string }> = {
  pass: { dot: "bg-rx-emerald", label: "Pass" },
  warn: { dot: "bg-rx-amber", label: "Warn" },
  fail: { dot: "bg-rx-rose", label: "Fail" },
  neutral: { dot: "bg-muted-foreground", label: "Idle" },
}

function formatValue(item: MetricsRowItem) {
  const { value, decimals } = item
  if (typeof value === "string") return value
  if (!Number.isFinite(value)) return "—"
  const places =
    decimals ??
    (Number.isInteger(value) ? 0 : Math.min(4, String(value).split(".")[1]?.length ?? 0))
  return value.toLocaleString("en-US", {
    minimumFractionDigits: places,
    maximumFractionDigits: places,
  })
}

function MetricsRow({
  className,
  variant = "default",
  size = "md",
  metrics = [],
  emptyLabel = "No metrics yet.",
  ...props
}: MetricsRowProps & MetricsRowVariantProps) {
  if (metrics.length === 0) {
    return (
      <div data-slot="metrics-row" className={cn(metricsRowVariants({ variant, size }), className)}>
        <p className="py-2 text-sm text-muted-foreground">{emptyLabel}</p>
      </div>
    )
  }

  return (
    <ul
      data-slot="metrics-row"
      className={cn("s02-list-in", metricsRowVariants({ variant, size }), className)}
      {...props}
    >
      {metrics.map((item) => {
        const status = item.status ? STATUS_META[item.status] : null
        return (
          <li
            key={item.id}
            data-metrics-row-item={item.id}
            className="-mx-2 flex min-h-11 items-center justify-between gap-3 rounded-md border-b border-border/35 px-2 py-2.5 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none last:border-b-0 hover:bg-muted/40 focus-within:bg-muted/40"
          >
            <span className="flex min-w-0 items-center gap-2">
              {status ? (
                <span
                  aria-hidden="true"
                  data-metrics-row-dot={item.status}
                  className={cn(
                    "size-2 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    status.dot,
                    item.status === "fail" && "s02-breathe",
                  )}
                />
              ) : null}
              <span className="min-w-0">
                <span className="block truncate text-sm text-foreground">{item.label}</span>
                {item.detail ? (
                  <span className="block truncate text-xs text-muted-foreground">{item.detail}</span>
                ) : null}
              </span>
            </span>
            <span className="flex shrink-0 items-baseline gap-2">
              {status ? <span className="text-xs text-muted-foreground">{status.label}</span> : null}
              {item.delta !== undefined && item.delta !== 0 ? (
                <span
                  data-delta-direction={item.delta > 0 ? "up" : "down"}
                  className={cn(
                    "inline-flex items-center gap-0.5 font-dotmatrix text-xs tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    item.delta > 0 ? "text-rx-emerald" : "text-rx-rose",
                  )}
                >
                  <span className="sr-only">{item.delta > 0 ? "increased " : "decreased "}</span>
                  {item.delta > 0 ? (
                    <TrendUp size={16} weight="light" aria-hidden="true" />
                  ) : (
                    <TrendDown size={16} weight="light" aria-hidden="true" />
                  )}
                  {`${item.delta > 0 ? "+" : ""}${item.delta.toLocaleString("en-US", {
                    minimumFractionDigits: Number.isInteger(item.delta) ? 0 : 1,
                    maximumFractionDigits: 2,
                  })}%`}
                </span>
              ) : null}
              <span className="font-dotmatrix text-sm text-foreground tabular-nums">
                {formatValue(item)}
                {item.unit ? <span className="ml-1 text-xs text-muted-foreground">{item.unit}</span> : null}
              </span>
            </span>
          </li>
        )
      })}
    </ul>
  )
}

export { MetricsRow }
