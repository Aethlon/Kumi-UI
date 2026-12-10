import * as React from "react"

import { ChevronDownIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import {
  memoryListVariants,
  type MemoryListVariantProps,
} from "./memory-list.variants"
import type { MemoryListItem, MemoryListProps } from "./memory-list.types"

type SortMode = "importance" | "recent"

function clampImportance(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function importanceTone(value: number) {
  if (value >= 75) return "bg-brand"
  if (value >= 45) return "bg-rx-amber"
  return "bg-muted-foreground/50"
}

/*
 * MemoryList — compact memory rows ranked by importance. Each row expands
 * in place (source, updated, full text); a sort toggle re-ranks by
 * importance or recency without remounting the list.
 */
function MemoryList({
  items,
  title = "Memories",
  defaultSelectedId,
  selectedId,
  onSelect,
  className,
  variant,
  size = "md",
  ...props
}: MemoryListProps & MemoryListVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? null,
  )
  const [sort, setSort] = React.useState<SortMode>("importance")
  const activeId = selectedId ?? internalId

  const rows = [...items].sort((a, b) =>
    sort === "importance"
      ? clampImportance(b.importance) - clampImportance(a.importance)
      : (b.timestamp ?? 0) - (a.timestamp ?? 0),
  )

  function toggle(item: MemoryListItem) {
    const next = activeId === item.id ? null : item.id
    if (selectedId === undefined) setInternalId(next)
    onSelect?.(item)
  }

  return (
    <div
      data-slot="memory-list"
      className={cn(memoryListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {items.length} ROWS
        </p>
        <div className="flex gap-1.5" aria-label="Sort memories">
          {(["importance", "recent"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={sort === mode}
              onClick={() => setSort(mode)}
              className={cn(
                "rounded-lg px-2 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50",
                sort === mode
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {mode === "importance" ? "Importance" : "Recent"}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No memories stored yet.
        </p>
      ) : (
        <ul className="mt-3 grid gap-1" aria-label="Memory rows">
          {rows.map((item) => {
            const importance = clampImportance(item.importance)
            const expanded = activeId === item.id
            return (
              <li
                key={item.id}
                className={cn(
                  "min-w-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                  expanded ? "bg-muted/70" : "hover:bg-muted/50",
                )}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-label={`Memory: ${item.text}`}
                  onClick={() => toggle(item)}
                  className="flex w-full min-w-0 items-center gap-3 rounded-lg px-2.5 py-2 text-left outline-none transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50"
                >
                  <span
                    role="meter"
                    aria-label={`Importance ${importance}`}
                    aria-valuenow={importance}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-1.5 w-14 shrink-0 overflow-hidden rounded-lg bg-muted"
                  >
                    <span
                      className={cn(
                        "block h-full transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                        importanceTone(importance),
                      )}
                      style={{ width: `${importance}%` }}
                    />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {item.text}
                    </span>
                    <span className="block truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {[
                        item.kind?.toUpperCase(),
                        item.updated,
                        `IMPORTANCE ${importance}`,
                      ]
                        .filter(Boolean)
                        .join(" · ")}
                    </span>
                  </span>
                  <ChevronDownIcon
                    className={cn(
                      "size-4 shrink-0 text-muted-foreground transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)]",
                      expanded && "rotate-180",
                    )}
                    aria-hidden
                  />
                </button>
                {expanded ? (
                  <div className="s02-reveal grid gap-1 px-2.5 pb-2.5 pl-[4.75rem]">
                    <p className="text-sm font-normal wrap-break-word text-muted-foreground">
                      {item.text}
                    </p>
                    <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {[item.source && `SOURCE ${item.source}`, item.updated && `UPDATED ${item.updated}`]
                        .filter(Boolean)
                        .join(" · ") || "NO SOURCE RECORDED"}
                    </p>
                  </div>
                ) : null}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { MemoryList }
