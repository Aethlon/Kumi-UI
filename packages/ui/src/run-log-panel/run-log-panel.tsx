import * as React from "react"
import { ListIcon as ListBullets } from "@kumi/icons"

import { AgentSurfaceHeader } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"
import { runLogPanelVariants, type RunLogPanelVariantProps } from "./run-log-panel.variants"
import type { RunLogFilter, RunLogLevel, RunLogPanelProps } from "./run-log-panel.types"

const FILTERS: { id: RunLogFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "info", label: "Info" },
  { id: "success", label: "Ok" },
  { id: "warn", label: "Warn" },
  { id: "error", label: "Error" },
  { id: "debug", label: "Debug" },
]

/* Severity rail: sky info, emerald ok, amber warn, rose error, muted debug. */
const LEVEL_RAIL: Record<RunLogLevel, string> = {
  info: "border-l-rx-sky/60",
  success: "border-l-rx-emerald/60",
  warn: "border-l-rx-amber/70",
  error: "border-l-rx-rose/70",
  debug: "border-l-border",
}

function levelBadge(level: RunLogLevel) {
  switch (level) {
    case "error":
      return { variant: "destructive" as const, className: "font-dotmatrix text-[0.62rem]" }
    case "success":
      return { variant: "outline" as const, className: "font-dotmatrix text-[0.62rem] text-rx-emerald" }
    case "warn":
      return { variant: "outline" as const, className: "font-dotmatrix text-[0.62rem] text-rx-amber" }
    case "debug":
      return { variant: "ghost" as const, className: "font-dotmatrix text-[0.62rem]" }
    default:
      return { variant: "outline" as const, className: "font-dotmatrix text-[0.62rem] text-rx-sky" }
  }
}

function RunLogPanel({
  lines = [],
  title = "Run log",
  subtitle,
  initialFilter = "all",
  filterable = true,
  className,
  variant,
  size,
  ...props
}: RunLogPanelProps & RunLogPanelVariantProps) {
  const [filter, setFilter] = React.useState<RunLogFilter>(initialFilter)
  const visible = filter === "all" ? lines : lines.filter((line) => line.level === filter)

  return (
    <section
      data-slot="run-log-panel"
      data-filter={filter}
      aria-label={title}
      className={cn(runLogPanelVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<ListBullets size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <span aria-live="polite" className="font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
            <span
              key={`${visible.length}/${lines.length}`}
              className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              {visible.length}/{lines.length}
            </span>
          </span>
        }
      />

      {filterable ? (
        <div role="group" aria-label="Filter log by level" className="flex flex-wrap gap-1.5">
          {FILTERS.map((entry) => (
            <Button
              key={entry.id}
              type="button"
              size="xs"
              variant={filter === entry.id ? "secondary" : "ghost"}
              aria-pressed={filter === entry.id}
              onClick={() => setFilter(entry.id)}
              className="font-dotmatrix text-[0.65rem] uppercase max-sm:min-h-11"
            >
              {entry.label}
            </Button>
          ))}
        </div>
      ) : null}

      {visible.length > 0 ? (
        <div
          role="log"
          aria-label="Run log lines"
          tabIndex={0}
          className="max-h-56 min-w-0 overflow-y-auto overscroll-contain rounded-lg border border-border/35 bg-background/60 p-1.5 outline-none [scrollbar-width:thin] focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          <ol className="flex flex-col">
            {visible.map((line, index) => {
              const badge = levelBadge(line.level)
              const latest = index === visible.length - 1
              return (
                <li
                  key={line.id ?? `${line.time}-${line.level}-${index}`}
                  data-level={line.level}
                  data-latest={latest ? "" : undefined}
                  className={cn(
                    "flex min-w-0 items-start gap-2 rounded-md border-l-2 px-2 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/50 active:bg-muted/70",
                    LEVEL_RAIL[line.level],
                    latest && "motion-safe:animate-[s02-item-in_220ms_var(--ease-snappy)_both] motion-reduce:animate-none",
                  )}
                >
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {line.time}
                  </span>
                  <Badge variant={badge.variant} className={cn("w-12 shrink-0 justify-center", badge.className)}>
                    {line.level.toUpperCase()}
                  </Badge>
                  <span className="min-w-0 flex-1 text-xs font-normal break-words text-foreground">
                    {line.message}
                    {line.source ? (
                      <span className="ml-1.5 font-dotmatrix text-[0.62rem] text-muted-foreground">{line.source}</span>
                    ) : null}
                  </span>
                </li>
              )
            })}
          </ol>
        </div>
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
          {lines.length === 0 ? "No log lines yet." : "No log lines match this filter."}
        </p>
      )}
    </section>
  )
}

export { RunLogPanel }
