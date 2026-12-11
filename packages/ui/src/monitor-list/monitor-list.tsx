import type * as React from "react"
import { useState } from "react"
import { ActivityIcon as Pulse } from "@kumi/icons"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export const monitorListVariants = cva(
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

export type MonitorListVariantProps = VariantProps<typeof monitorListVariants>

export type MonitorListStatus = "up" | "down" | "degraded" | "paused"
export type MonitorListFilter = "all" | "up" | "degraded" | "down"

export interface MonitorListItem {
  id: string
  name: string
  target?: string
  status: MonitorListStatus
  uptime?: number
  lastChecked?: string
}

export interface MonitorListProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  monitors?: MonitorListItem[]
  filter?: MonitorListFilter
  defaultFilter?: MonitorListFilter
  onFilterChange?: (filter: MonitorListFilter) => void
}

const DEFAULT_MONITORS: MonitorListItem[] = [
  { id: "api", name: "API health check", target: "api.example.com/health", status: "up", uptime: 99.98, lastChecked: "08:42" },
  { id: "checkout", name: "Checkout flow", target: "checkout.example.com", status: "degraded", uptime: 99.41, lastChecked: "08:41" },
  { id: "billing", name: "Billing webhook", target: "hooks.example.com/billing", status: "up", uptime: 100, lastChecked: "08:40" },
  { id: "search", name: "Search indexer", target: "search.example.com", status: "down", uptime: 97.2, lastChecked: "08:39" },
  { id: "legacy", name: "Legacy importer", target: "import.example.com", status: "paused", lastChecked: "—" },
]

const FILTERS: { value: MonitorListFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "up", label: "Up" },
  { value: "degraded", label: "Degraded" },
  { value: "down", label: "Down" },
]

const STATUS_LABEL: Record<MonitorListStatus, string> = {
  up: "UP",
  down: "DOWN",
  degraded: "DEGRADED",
  paused: "PAUSED",
}

const STATUS_DOT: Record<MonitorListStatus, string> = {
  up: "bg-rx-emerald",
  down: "bg-rx-rose",
  degraded: "bg-rx-amber",
  paused: "bg-muted-foreground/60",
}

const STATUS_TEXT: Record<MonitorListStatus, string> = {
  up: "text-rx-emerald",
  down: "text-rx-rose",
  degraded: "text-rx-amber",
  paused: "text-muted-foreground",
}

const CHIP =
  "inline-flex min-h-11 items-center rounded-lg border border-border/35 px-2.5 text-xs font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none sm:min-h-7"

function MonitorList({
  title = "Monitors",
  monitors = DEFAULT_MONITORS,
  filter,
  defaultFilter = "all",
  onFilterChange,
  variant,
  size,
  className,
  ...props
}: MonitorListProps & MonitorListVariantProps) {
  const [internalFilter, setInternalFilter] = useState<MonitorListFilter>(defaultFilter)
  const activeFilter = filter ?? internalFilter

  const select = (next: MonitorListFilter) => {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  const upCount = monitors.filter((m) => m.status === "up").length
  const downCount = monitors.filter((m) => m.status === "down").length
  const visible = activeFilter === "all" ? monitors : monitors.filter((m) => m.status === activeFilter)

  return (
    <div
      data-slot="monitor-list"
      data-filter={activeFilter}
      className={cn(monitorListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Pulse size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums">
          <span className="text-muted-foreground">{upCount} UP</span>
          <span aria-hidden className="text-muted-foreground"> · </span>
          <span className={cn(downCount > 0 ? "text-rx-rose" : "text-muted-foreground")}>{downCount} DOWN</span>
        </p>
      </div>

      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter monitors">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            type="button"
            aria-pressed={activeFilter === f.value}
            onClick={() => select(f.value)}
            className={cn(
              CHIP,
              activeFilter === f.value
                ? "border-transparent bg-foreground text-background"
                : "bg-transparent text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-lg border border-border/35 bg-muted/30 px-3 py-5 text-center text-sm font-normal text-muted-foreground">
          {monitors.length === 0 ? "No monitors configured yet." : "No monitors in this state."}
        </p>
      ) : (
        <ul
          key={activeFilter}
          className="s02-list-in divide-y divide-border/35 rounded-lg border border-border/35 bg-muted/20"
        >
          {visible.map((monitor) => (
            <li
              key={monitor.id}
              data-monitor={monitor.id}
              data-status={monitor.status}
              className="flex min-w-0 items-center gap-3 px-3 py-2.5 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60 motion-reduce:transition-none"
            >
              <span
                aria-hidden
                className={cn(
                  "size-2 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  STATUS_DOT[monitor.status],
                )}
              />
              <span className="flex min-w-0 flex-1 flex-col">
                <span className="truncate text-sm font-normal text-foreground">{monitor.name}</span>
                <span className="truncate font-dotmatrix text-xs text-muted-foreground">
                  {[monitor.target, monitor.lastChecked ? `CHECKED ${monitor.lastChecked}` : undefined]
                    .filter(Boolean)
                    .join(" · ")}
                </span>
              </span>
              <span className="flex shrink-0 flex-col items-end">
                {monitor.uptime !== undefined ? (
                  <span className="font-dotmatrix text-sm whitespace-nowrap text-foreground tabular-nums">
                    {monitor.uptime.toFixed(2)}%
                  </span>
                ) : null}
                <span className={cn("font-dotmatrix text-xs whitespace-nowrap tabular-nums", STATUS_TEXT[monitor.status])}>
                  {STATUS_LABEL[monitor.status]}
                </span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export { MonitorList }
