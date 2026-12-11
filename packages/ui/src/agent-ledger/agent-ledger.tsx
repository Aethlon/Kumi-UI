import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ClockCounterClockwiseIcon as ClockCounterClockwise,
  FileCodeIcon as FileCode,
} from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface AgentLedgerEntry {
  id: string
  action: string
  target: string
  time: string
  undone?: boolean
  detail?: string
}

interface AgentLedgerLabels {
  title?: string
  undo?: string
  restore?: string
  undoneBadge?: string
}

function AgentLedger({
  entries: initialEntries,
  title = "Change ledger",
  subtitle,
  showTelemetry = true,
  labels,
  onToggleUndo,
  className,
}: {
  entries: AgentLedgerEntry[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  labels?: AgentLedgerLabels
  onToggleUndo?: (id: string, nextUndone: boolean) => void
  className?: string
}) {
  const [entries, setEntries] = React.useState(initialEntries)
  const [filter, setFilter] = React.useState<"all" | "active" | "undone">("all")

  const undoneCount = entries.filter((e) => e.undone).length
  const activeCount = entries.length - undoneCount

  const visible = React.useMemo(() => {
    if (filter === "active") return entries.filter((e) => !e.undone)
    if (filter === "undone") return entries.filter((e) => e.undone)
    return entries
  }, [entries, filter])

  function toggleEntry(id: string) {
    setEntries((prev) =>
      prev.map((entry) => {
        if (entry.id !== id) return entry
        const nextUndone = !entry.undone
        onToggleUndo?.(id, nextUndone)
        return { ...entry, undone: nextUndone }
      }),
    )
  }

  return (
    <AgentSurface
      data-slot="agent-ledger"
      aria-label={labels?.title ?? title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<ClockCounterClockwise size={16} weight="light" className="text-foreground" aria-hidden />}
        title={labels?.title ?? title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status="done"
            label={`${activeCount} Applied`}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            {
              label: "Total",
              value: (
                <span key={`total-${entries.length}`} className="s02-pop-in inline-block tabular-nums">
                  {entries.length}
                </span>
              ),
            },
            {
              label: "Applied",
              value: (
                <span key={`applied-${activeCount}`} className="s02-pop-in inline-block tabular-nums">
                  {activeCount}
                </span>
              ),
            },
            {
              label: "Undone",
              value: (
                <span key={`undone-${undoneCount}`} className="s02-pop-in inline-block tabular-nums">
                  {undoneCount}
                </span>
              ),
            },
          ]}
        />
      ) : null}

      <div className="flex items-center justify-between gap-2">
        <div role="tablist" aria-label="Filter ledger entries" className="inline-flex rounded-md bg-muted/45 p-0.5">
          {(["all", "active", "undone"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={filter === tab}
              data-active={filter === tab || undefined}
              onClick={() => setFilter(tab)}
              className={cn(
                "min-h-8 rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring/50 max-sm:min-h-11",
                filter === tab
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>
        <span
          key={`shown-${visible.length}`}
          className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
        >
          {visible.length} SHOWN
        </span>
      </div>

      {visible.length > 0 ? (
        <ul key={filter} className="s02-list-in grid gap-1.5">
          {visible.map((entry) => {
            const isUndone = Boolean(entry.undone)
            return (
              <li
                key={entry.id}
                data-state={isUndone ? "undone" : "applied"}
                className={cn(
                  "flex flex-wrap items-center justify-between gap-2.5 rounded-lg px-3 py-2 transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)]",
                  isUndone ? "bg-muted/20 opacity-60" : "bg-muted/35",
                )}
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5">
                  <span
                    aria-hidden
                    className={cn(
                      "mt-1 size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]",
                      isUndone ? "bg-rx-amber/70" : "bg-rx-emerald",
                    )}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="font-dotmatrix text-[0.68rem] text-foreground uppercase">
                        {entry.action}
                      </span>
                      <span className="inline-flex min-w-0 items-center gap-1 truncate font-dotmatrix text-xs text-muted-foreground">
                        <FileCode size={12} weight="light" className="shrink-0" aria-hidden />
                        <span className={cn("truncate transition-opacity duration-200", isUndone && "line-through")}>{entry.target}</span>
                      </span>
                    </div>
                    {entry.detail ? (
                      <p className="mt-0.5 truncate text-xs text-muted-foreground">{entry.detail}</p>
                    ) : null}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {entry.time}
                  </span>
                  {isUndone ? (
                    <span className="s02-pop-in rounded bg-card px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase motion-reduce:animate-none">
                      {labels?.undoneBadge ?? "Undone"}
                    </span>
                  ) : null}
                  <Button
                    size="xs"
                    variant="ghost"
                    onClick={() => toggleEntry(entry.id)}
                    className="gap-1 font-dotmatrix text-[0.65rem] active:bg-accent max-sm:min-h-11"
                  >
                    <ArrowCounterClockwise size={11} weight="light" aria-hidden />
                    {isUndone ? (labels?.restore ?? "Restore") : (labels?.undo ?? "Undo")}
                  </Button>
                </div>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="s02-pop-in py-3 text-center text-xs text-muted-foreground">No changes in this filter.</p>
      )}
    </AgentSurface>
  )
}

export { AgentLedger }
export type { AgentLedgerEntry, AgentLedgerLabels }
