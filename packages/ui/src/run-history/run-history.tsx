import * as React from "react"

import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

interface RunRecord {
  id: string
  title: string
  status: Status
  outcome?: string
  duration: string
  tokens?: number
  time: string
}

function RunHistory({
  runs,
  onSelect,
  defaultActiveId,
  className,
}: {
  runs: RunRecord[]
  onSelect?: (id: string, run: RunRecord) => void
  defaultActiveId?: string
  className?: string
}) {
  const [activeId, setActiveId] = React.useState<string | undefined>(
    defaultActiveId ?? runs[0]?.id,
  )

  function select(run: RunRecord) {
    setActiveId(run.id)
    onSelect?.(run.id, run)
  }

  return (
    <div
      data-slot="run-history"
      className={cn(
        "flex w-full max-w-md min-w-0 flex-col gap-1 rounded-2xl bg-card p-3 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3 px-2 pt-1 pb-2">
        <p className="text-micro">Run history</p>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span
            key={runs.length}
            className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {runs.length} {runs.length === 1 ? "run" : "runs"}
          </span>
        </p>
      </div>
      {runs.length > 0 ? (
        <ul
          className="s02-list-in grid max-h-[min(60dvh,26rem)] gap-1 overflow-y-auto overscroll-contain pr-0.5 [scrollbar-width:thin]"
          aria-label="Past runs"
        >
          {runs.map((run) => {
            const active = run.id === activeId
            return (
              <li key={run.id}>
                <button
                  type="button"
                  data-active={active || undefined}
                  aria-current={active || undefined}
                  onClick={() => select(run)}
                  className={cn(
                    "relative flex min-h-11 w-full min-w-0 items-center gap-3 overflow-hidden rounded-xl px-3 py-2.5 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] active:bg-muted/80",
                    active ? "bg-muted" : "hover:bg-muted/60",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "absolute inset-y-2 left-0 w-0.5 origin-center rounded-full bg-brand transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      active ? "scale-y-100" : "scale-y-0",
                    )}
                  />
                  <StatusIndicator status={run.status} showLabel={false} className="ml-1" />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {run.title}
                    </span>
                    {run.outcome ? (
                      <span className="block truncate text-xs font-normal text-muted-foreground">
                        {run.outcome}
                      </span>
                    ) : null}
                  </span>
                  <span className="shrink-0 text-right font-dotmatrix text-xs whitespace-nowrap text-muted-foreground tabular-nums">
                    <span className="block">{run.duration}</span>
                    <span className="block">
                      {[
                        run.tokens !== undefined
                          ? `${run.tokens.toLocaleString()} tok`
                          : undefined,
                        run.time,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="px-2 py-3 text-sm font-normal text-muted-foreground motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
          No runs yet.
        </p>
      )}
    </div>
  )
}

export { RunHistory }
export type { RunRecord }
