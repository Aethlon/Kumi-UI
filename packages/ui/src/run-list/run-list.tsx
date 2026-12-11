import * as React from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { WorkerStatus } from "../worker-status/worker-status"
import type { RunListItem, RunListProps } from "./run-list.types"
import { runListVariants, type RunListVariantProps } from "./run-list.variants"

type RunFilter = "all" | "running" | "done" | "failed"

const FILTERS: { value: RunFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "running", label: "Running" },
  { value: "done", label: "Done" },
  { value: "failed", label: "Failed" },
]

/* One hue per meaning: live is sky, passing is emerald, failed is rose. */
const FILTER_TONE: Record<RunFilter, string | undefined> = {
  all: undefined,
  running: "bg-rx-sky",
  done: "bg-rx-emerald",
  failed: "bg-rx-rose",
}

function metaLine(run: RunListItem): string | undefined {
  const parts = [
    run.duration,
    run.tokens === undefined ? undefined : `${run.tokens.toLocaleString()} tok`,
    run.meta,
  ].filter(Boolean)
  return parts.length > 0 ? parts.join(" · ") : undefined
}

function RunList({
  title = "Runs",
  subtitle,
  runs,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onSelect,
  filterable = false,
  emptyTitle = "No runs yet.",
  variant,
  className,
  ...props
}: RunListProps & RunListVariantProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | undefined>(
    defaultSelectedId ?? runs[0]?.id,
  )
  const [filter, setFilter] = React.useState<RunFilter>("all")
  const selectedId = selectedIdProp ?? internalSelectedId

  const visibleRuns =
    filterable && filter !== "all" ? runs.filter((run) => run.status === filter) : runs

  function select(run: RunListItem) {
    if (selectedIdProp === undefined) setInternalSelectedId(run.id)
    onSelect?.(run)
  }

  return (
    <section
      data-slot="run-list"
      data-filter={filter}
      aria-label={title}
      className={cn(runListVariants({ variant }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3 px-1">
        <div className="flex min-w-0 items-baseline gap-2">
          <h3 className="truncate text-sm font-normal text-foreground">{title}</h3>
          {subtitle ? (
            <p className="truncate text-xs font-normal text-muted-foreground">{subtitle}</p>
          ) : null}
        </div>
        <p className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <span
            key={runs.length}
            className="inline-block motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
          >
            {runs.length} {runs.length === 1 ? "run" : "runs"}
          </span>
        </p>
      </div>

      {filterable ? (
        <div
          className="flex flex-wrap items-center gap-1 px-1"
          role="group"
          aria-label="Filter runs by status"
        >
          {FILTERS.map((item) => (
            <button
              key={item.value}
              type="button"
              aria-pressed={filter === item.value}
              onClick={() => setFilter(item.value)}
              className={cn(
                "min-h-9 rounded-md px-2.5 py-1 font-dotmatrix text-[0.65rem] uppercase transition-[background-color,color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] max-sm:min-h-11 sm:min-h-7",
                filter === item.value
                  ? "bg-muted text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="inline-flex items-center gap-1.5">
                {FILTER_TONE[item.value] ? (
                  <span
                    aria-hidden
                    className={cn("size-1.5 rounded-full", FILTER_TONE[item.value])}
                  />
                ) : null}
                {item.label}
              </span>
            </button>
          ))}
        </div>
      ) : null}

      {visibleRuns.length > 0 ? (
        <ul
          key={filter}
          className="s02-list-in grid max-h-[min(60dvh,28rem)] gap-1 overflow-y-auto overscroll-contain pr-0.5 [scrollbar-width:thin]"
          aria-label="Runs"
        >
          {visibleRuns.map((run) => {
            const selected = run.id === selectedId
            const meta = metaLine(run)
            return (
              <li key={run.id}>
                <button
                  type="button"
                  data-selected={selected || undefined}
                  aria-current={selected || undefined}
                  aria-label={run.title}
                  onClick={() => select(run)}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 items-center gap-2.5 rounded-xl px-3 py-2 text-left outline-none transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-muted/80",
                    selected ? "bg-muted shadow-[var(--shadow-surface)]" : "hover:bg-muted/60",
                  )}
                >
                  <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <span className="flex min-w-0 items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-normal text-foreground">
                        {run.title}
                      </span>
                      {run.startedAt ? (
                        <span className="shrink-0 font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                          {run.startedAt}
                        </span>
                      ) : null}
                    </span>
                    <span className="flex min-w-0 flex-wrap items-center gap-x-2.5 gap-y-0.5">
                      <WorkerStatus status={run.status} appearance="plain" />
                      {meta ? (
                        <span className="truncate font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">
                          {meta}
                        </span>
                      ) : null}
                    </span>
                  </span>
                  <CaretRight
                    size={14}
                    weight="light"
                    aria-hidden
                    className={cn(
                      "shrink-0 text-muted-foreground transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      selected ? "translate-x-0 opacity-100" : "-translate-x-0.5 opacity-0",
                    )}
                  />
                </button>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="px-2 py-3 text-sm font-normal text-muted-foreground motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
          {runs.length === 0 ? emptyTitle : "No runs match this filter."}
        </p>
      )}
    </section>
  )
}

export { RunList }
