import * as React from "react"
import { PushPinIcon as PushPin } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { SourceCard } from "../source-card/source-card"
import {
  sourceListVariants,
  type SourceListVariantProps,
} from "./source-list.variants"
import type { SourceListProps } from "./source-list.types"

type SortMode = "relevance" | "recent"

/*
 * SourceList — browsable source rows built on the shipped SourceCard
 * (letter tile favicon, host, snippet). Pins float a source to the top of
 * the list; the sort toggle re-ranks by relevance or access recency.
 * Relevance and access time are always printed under each card.
 */
function SourceList({
  sources,
  title = "Sources",
  defaultSort = "relevance",
  pinnedIds,
  defaultPinnedIds = [],
  onPinToggle,
  onSelect,
  className,
  variant,
  size = "md",
  ...props
}: SourceListProps & SourceListVariantProps) {
  const [sort, setSort] = React.useState<SortMode>(defaultSort)
  const [internalPinned, setInternalPinned] = React.useState<string[]>(
    defaultPinnedIds,
  )
  const pinned = pinnedIds ?? internalPinned

  const rows = [...sources].sort((a, b) => {
    const aPinned = pinned.includes(a.id) ? 1 : 0
    const bPinned = pinned.includes(b.id) ? 1 : 0
    if (aPinned !== bPinned) return bPinned - aPinned
    if (sort === "relevance") return (b.relevance ?? 0) - (a.relevance ?? 0)
    return (b.accessed ?? "").localeCompare(a.accessed ?? "")
  })

  function togglePin(id: string) {
    const source = sources.find((entry) => entry.id === id)
    if (!source) return
    const next = pinned.includes(id)
      ? pinned.filter((entry) => entry !== id)
      : [...pinned, id]
    if (pinnedIds === undefined) setInternalPinned(next)
    onPinToggle?.(source, next.includes(id))
  }

  return (
    <div
      data-slot="source-list"
      className={cn(sourceListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          <span
            key={`${sources.length}-${pinned.length}`}
            data-motion="roll"
            className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)]"
          >
            {sources.length} SOURCES · {pinned.length} PINNED
          </span>
        </p>
        <div className="flex gap-1.5" aria-label="Sort sources">
          {(["relevance", "recent"] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              aria-pressed={sort === mode}
              onClick={() => setSort(mode)}
              className={cn(
                "min-h-11 rounded-lg px-2 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] motion-reduce:transition-none sm:min-h-6",
                sort === mode
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              {mode === "relevance" ? "Relevance" : "Recent"}
            </button>
          ))}
        </div>
      </div>

      {rows.length === 0 ? (
        <p className="s02-pop-in pt-3 text-sm font-normal text-muted-foreground">
          No sources yet.
        </p>
      ) : (
        <ul className="s02-list-in mt-3 grid gap-2" aria-label="Source rows">
          {rows.map((source, index) => {
            const isPinned = pinned.includes(source.id)
            const relevance =
              source.relevance === undefined
                ? null
                : Math.min(100, Math.max(0, Math.round(source.relevance)))
            return (
              <li key={source.id} className="min-w-0">
                <div
                  className={cn(
                    "flex min-w-0 items-start gap-1.5 transition-[box-shadow,background-color] duration-200 ease-[var(--ease-snappy)]",
                    isPinned && "rounded-lg ring-2 ring-brand/50 ring-offset-0",
                    onSelect && "cursor-pointer",
                  )}
                  onClick={() => onSelect?.(source)}
                >
                  <span className="min-w-0 flex-1">
                    <SourceCard
                      title={source.title}
                      url={source.url}
                      snippet={source.snippet}
                      index={index + 1}
                      className="max-w-none"
                    />
                  </span>
                  <button
                    type="button"
                    aria-pressed={isPinned}
                    aria-label={`${isPinned ? "Unpin" : "Pin"} source: ${source.title}`}
                    onClick={(event) => {
                      event.stopPropagation()
                      togglePin(source.id)
                    }}
                    className={cn(
                      "mt-1.5 inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-lg outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-90 motion-reduce:transition-none sm:min-h-7 sm:min-w-7",
                      isPinned
                        ? "bg-brand/10 text-brand"
                        : "text-muted-foreground hover:bg-accent hover:text-foreground",
                    )}
                  >
                    <span
                      key={isPinned ? "pinned" : "unpinned"}
                      data-motion="state"
                      className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]"
                    >
                      <PushPin size={14} weight={isPinned ? "fill" : "light"} aria-hidden />
                    </span>
                  </button>
                </div>
                <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 px-1 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                  {source.kind ? <span>{source.kind.toUpperCase()}</span> : null}
                  {source.accessed ? <span>ACCESSED {source.accessed}</span> : null}
                  {relevance !== null ? (
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        role="meter"
                        aria-label={`Relevance ${relevance}`}
                        aria-valuenow={relevance}
                        aria-valuemin={0}
                        aria-valuemax={100}
                        className="h-1.5 w-14 overflow-hidden rounded-lg bg-muted"
                      >
                        <span
                          className="block h-full bg-brand transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)]"
                          style={{ width: `${relevance}%` }}
                        />
                      </span>
                      RELEVANCE {relevance}
                    </span>
                  ) : null}
                </p>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export { SourceList }
