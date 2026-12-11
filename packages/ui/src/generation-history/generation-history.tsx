import * as React from "react"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../select/select"
import { generationHistoryVariants, type GenerationHistoryVariantProps } from "./generation-history.variants"
import {
  DEFAULT_GENERATION_HISTORY_ITEMS,
  type GenerationHistoryFilter,
  type GenerationHistoryProps,
  type GenerationHistoryStatus,
} from "./generation-history.types"

const STATUS_BADGE: Record<GenerationHistoryStatus, { label: string; variant: "secondary" | "outline" | "destructive"; dot: string }> = {
  done: { label: "Done", variant: "secondary", dot: "bg-rx-emerald" },
  running: { label: "Running", variant: "outline", dot: "bg-rx-sky" },
  failed: { label: "Failed", variant: "destructive", dot: "bg-rx-rose" },
}

function GenerationHistory({
  className,
  variant,
  size,
  items = DEFAULT_GENERATION_HISTORY_ITEMS,
  selectedId,
  defaultSelectedId = null,
  onSelect,
  filter,
  defaultFilter = "all",
  onFilterChange,
  emptyLabel = "No generations match this filter.",
  ...props
}: GenerationHistoryProps & GenerationHistoryVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | null>(defaultSelectedId)
  const [internalFilter, setInternalFilter] = React.useState<GenerationHistoryFilter>(defaultFilter)
  const activeFilter = filter ?? internalFilter
  const activeSelected = selectedId ?? internalSelected
  const visible = activeFilter === "all" ? items : items.filter((i) => i.status === activeFilter)

  function chooseFilter(next: GenerationHistoryFilter | null) {
    const value = (next ?? "all") as GenerationHistoryFilter
    if (filter === undefined) setInternalFilter(value)
    onFilterChange?.(value)
  }

  function choose(id: string) {
    const item = items.find((i) => i.id === id)
    if (selectedId === undefined) setInternalSelected(id)
    if (item) onSelect?.(item)
  }

  return (
    <div data-slot="generation-history" className={cn(generationHistoryVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-normal text-foreground">History</p>
        <Select value={activeFilter} onValueChange={chooseFilter}>
          <SelectTrigger size="sm" aria-label="Filter history by status" className="min-h-11 w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All</SelectItem>
            <SelectItem value="done">Done</SelectItem>
            <SelectItem value="running">Running</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {visible.length === 0 ? (
        <p className="s02-pop-in rounded-xl bg-muted/50 px-3 py-6 text-center text-sm font-normal text-muted-foreground motion-reduce:animate-none">{emptyLabel}</p>
      ) : (
        <ul
          key={activeFilter}
          role="listbox"
          aria-label="Generation history"
          className="s02-list-in flex min-w-0 flex-col gap-1"
        >
          {visible.map((item) => {
            const meta = STATUS_BADGE[item.status]
            const selected = activeSelected === item.id
            return (
              <li key={item.id} className="min-w-0">
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onClick={() => choose(item.id)}
                  className={cn(
                    "flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg border px-2.5 py-2 text-left transition-[background-color,border-color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100",
                    selected ? "border-brand/60 bg-accent text-foreground" : "border-transparent text-foreground hover:bg-accent/70",
                  )}
                >
                  <span
                    aria-hidden
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      meta.dot,
                      item.status === "running" && "s02-breathe motion-reduce:animate-none",
                    )}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal">{item.prompt}</span>
                    <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {[item.model?.toUpperCase(), item.seed !== undefined ? `SEED ${item.seed}` : null].filter(Boolean).join(" · ")}
                    </span>
                  </span>
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{item.timestamp}</span>
                  <Badge variant={meta.variant} className="shrink-0">{meta.label}</Badge>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { GenerationHistory }
