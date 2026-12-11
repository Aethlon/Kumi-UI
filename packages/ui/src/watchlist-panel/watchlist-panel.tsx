import type * as React from "react"
import { useState } from "react"
import { EyeIcon as Eye, SearchIcon as MagnifyingGlass } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export const watchlistPanelVariants = cva(
  "flex w-full max-w-xl flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type WatchlistPanelVariantProps = VariantProps<typeof watchlistPanelVariants>

export type WatchlistPanelStatus = "ok" | "warning" | "breached"

export interface WatchlistPanelItem {
  id: string
  label: string
  /** Pre-formatted current value, e.g. "842 ms". */
  value: string
  thresholdLabel?: string
  status: WatchlistPanelStatus
  deltaLabel?: string
}

export interface WatchlistPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  items?: WatchlistPanelItem[]
  /** Controlled search text. Omit for uncontrolled (see defaultQuery). */
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
}

const DEFAULT_ITEMS: WatchlistPanelItem[] = [
  { id: "latency", label: "p95 latency", value: "842 ms", thresholdLabel: "ALERT ABOVE 800 MS", status: "breached", deltaLabel: "+12% / 1H" },
  { id: "errors", label: "error rate", value: "1.84 %", thresholdLabel: "ALERT ABOVE 2 %", status: "warning", deltaLabel: "+0.3 / 1H" },
  { id: "cpu", label: "CPU util", value: "61 %", thresholdLabel: "ALERT ABOVE 85 %", status: "ok" },
  { id: "queue", label: "queue depth", value: "214", thresholdLabel: "ALERT ABOVE 500", status: "ok" },
  { id: "cache", label: "cache hit rate", value: "93.2 %", thresholdLabel: "ALERT BELOW 90 %", status: "ok", deltaLabel: "+1.1 / 1H" },
]

const STATUS_DOT: Record<WatchlistPanelStatus, string> = {
  ok: "bg-rx-emerald",
  warning: "bg-rx-amber",
  breached: "bg-rx-rose",
}

const STATUS_TEXT: Record<WatchlistPanelStatus, string> = {
  ok: "text-muted-foreground",
  warning: "text-rx-amber",
  breached: "text-rx-rose",
}

const STATUS_LABEL: Record<WatchlistPanelStatus, string> = {
  ok: "OK",
  warning: "WARNING",
  breached: "BREACHED",
}

function WatchlistPanel({
  title = "Watchlist",
  items = DEFAULT_ITEMS,
  query,
  defaultQuery = "",
  onQueryChange,
  variant,
  size,
  className,
  ...props
}: WatchlistPanelProps & WatchlistPanelVariantProps) {
  const [internalQuery, setInternalQuery] = useState(defaultQuery)
  const activeQuery = query ?? internalQuery
  const needle = activeQuery.trim().toLowerCase()
  const visible = needle
    ? items.filter(
        (item) =>
          item.label.toLowerCase().includes(needle) ||
          (item.thresholdLabel ?? "").toLowerCase().includes(needle),
      )
    : items

  const handleChange = (next: string) => {
    if (query === undefined) setInternalQuery(next)
    onQueryChange?.(next)
  }

  return (
    <div
      data-slot="watchlist-panel"
      data-query={activeQuery}
      className={cn(watchlistPanelVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Eye size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p aria-live="polite" className="shrink-0 font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
          {visible.length} OF {items.length} WATCHED
        </p>
      </div>

      <div className="relative">
        <MagnifyingGlass
          size={16}
          weight="light"
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
        />
        <input
          type="search"
          value={activeQuery}
          onChange={(e) => handleChange(e.target.value)}
          aria-label="Filter watchlist"
          placeholder="Filter watched metrics…"
          className="h-11 w-full rounded-lg border border-border/35 bg-muted/30 pr-3 pl-8 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:h-9"
        />
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/30 px-3 py-5 text-center text-sm font-normal text-muted-foreground">
          {items.length === 0
            ? "Nothing on the watchlist yet."
            : `No watched metrics match “${activeQuery.trim()}”.`}
        </p>
      ) : (
        <ul className="divide-y divide-border/35 rounded-lg border border-border/35 bg-muted/20">
          {visible.map((item) => (
            <li
              key={item.id}
              data-item={item.id}
              data-status={item.status}
              className="flex min-w-0 items-center gap-3 px-3 py-2.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 motion-reduce:transition-none"
            >
              <span aria-hidden className={cn("size-2 shrink-0 rounded-full", STATUS_DOT[item.status])} />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-normal text-foreground">{item.label}</span>
                <span className="truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {[item.thresholdLabel, item.deltaLabel].filter(Boolean).join(" · ")}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end">
                <span className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
                  {item.value}
                </span>
                <span className={cn("font-dotmatrix text-xs whitespace-nowrap tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", STATUS_TEXT[item.status])}>
                  {STATUS_LABEL[item.status]}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { WatchlistPanel }
