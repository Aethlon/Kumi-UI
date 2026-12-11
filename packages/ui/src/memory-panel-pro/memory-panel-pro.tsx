import * as React from "react"

import {
  SearchIcon,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  BrainIcon as Brain,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { MemoryCard } from "../memory-card/memory-card"
import {
  memoryPanelProVariants,
  type MemoryPanelProVariantProps,
} from "./memory-panel-pro.variants"
import type {
  MemoryPanelProItem,
  MemoryPanelProProps,
} from "./memory-panel-pro.types"

const ALL = "all"

/* Kind hues: sky = semantic, violet = episodic, emerald = procedural. */
const TYPE_DOT: Record<string, string> = {
  semantic: "bg-rx-sky",
  episodic: "bg-rx-violet",
  procedural: "bg-rx-emerald",
}

/*
 * MemoryPanelPro — searchable memory browser. Type chips filter the list,
 * the search field narrows by text/source/tag, and each entry renders the
 * shipped MemoryCard with an importance readout. Forgetting lands the card
 * in an undo tray instead of vanishing silently.
 */
function MemoryPanelPro({
  items: initialItems,
  title = "Memories",
  searchPlaceholder = "Search memories…",
  defaultQuery = "",
  onForget,
  onUndo,
  onEdit,
  onSelect,
  className,
  variant,
  size = "md",
  ...props
}: MemoryPanelProProps & MemoryPanelProVariantProps) {
  const [items, setItems] = React.useState<MemoryPanelProItem[]>(initialItems)
  const [query, setQuery] = React.useState(defaultQuery)
  const [typeFilter, setTypeFilter] = React.useState<string>(ALL)
  const [removed, setRemoved] = React.useState<MemoryPanelProItem[]>([])
  const [selectedId, setSelectedId] = React.useState<string | null>(null)

  const types = React.useMemo(
    () => [...new Set(items.map((item) => item.type ?? "semantic"))],
    [items],
  )

  const visible = items.filter((item) => {
    const itemType = item.type ?? "semantic"
    if (typeFilter !== ALL && itemType !== typeFilter) return false
    const needle = query.trim().toLowerCase()
    if (!needle) return true
    const haystack = [item.text, item.source ?? "", itemType, ...(item.tags ?? [])]
      .join(" ")
      .toLowerCase()
    return haystack.includes(needle)
  })

  function forget(item: MemoryPanelProItem) {
    setItems((current) => current.filter((entry) => entry.id !== item.id))
    setRemoved((tray) => [...tray, item])
    if (selectedId === item.id) setSelectedId(null)
    onForget?.(item)
  }

  function undo(item: MemoryPanelProItem) {
    setItems((current) => [...current, item])
    setRemoved((tray) => tray.filter((entry) => entry.id !== item.id))
    onUndo?.(item)
  }

  return (
    <div
      data-slot="memory-panel-pro"
      className={cn(memoryPanelProVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center gap-2">
        <Brain size={16} weight="light" className="shrink-0 text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="shrink-0 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          <span key={`${visible.length}-${items.length}`} className="s02-pop-in inline-block motion-reduce:animate-none">
            {visible.length} / {items.length} MEMORIES
          </span>
        </p>
      </div>

      <div className="relative mt-3">
        <SearchIcon className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
        <Input
          type="search"
          value={query}
          aria-label="Search memories"
          placeholder={searchPlaceholder}
          className="h-11 pl-8 sm:h-9"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>

      <div className="mt-2.5 flex flex-wrap gap-1.5" aria-label="Memory type filter">
        {[ALL, ...types].map((type) => {
          const active = typeFilter === type
          const count =
            type === ALL
              ? items.length
              : items.filter((item) => (item.type ?? "semantic") === type).length
          return (
            <button
              key={type}
              type="button"
              aria-pressed={active}
              onClick={() => setTypeFilter(type)}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-normal outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none sm:min-h-6",
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground hover:text-foreground",
              )}
            >
              <span
                aria-hidden
                className={cn("size-1.5 rounded-full", type === ALL ? "bg-brand" : TYPE_DOT[type] ?? "bg-muted-foreground")}
              />
              {type === ALL ? "All" : type}
              <span className="font-dotmatrix text-[0.65rem] tabular-nums">{count}</span>
            </button>
          )
        })}
      </div>

      {visible.length === 0 ? (
        <p className="s02-pop-in pt-4 pb-1 text-sm font-normal text-muted-foreground motion-reduce:animate-none">
          No memories match this search.
        </p>
      ) : (
        <ul className="s02-list-in mt-3 grid max-h-96 gap-3 overflow-y-auto overscroll-contain pr-0.5" aria-label="Memories">
          {visible.map((item) => {
            const importance =
              item.importance === undefined
                ? null
                : Math.min(100, Math.max(0, Math.round(item.importance)))
            const isSelected = selectedId === item.id
            return (
              <li key={item.id} className="grid min-w-0 gap-1.5">
                <div className="flex items-center gap-2 px-0.5">
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Select memory: ${item.text}`}
                    onClick={() => {
                      setSelectedId(isSelected ? null : item.id)
                      onSelect?.(item)
                    }}
                    className="min-h-11 min-w-0 flex-1 truncate text-left text-xs font-normal text-muted-foreground outline-none transition-colors duration-200 ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] motion-reduce:transition-none sm:min-h-0"
                  >
                    {item.tags?.length ? item.tags.join(" · ") : item.source ?? "Memory"}
                  </button>
                  {importance !== null ? (
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      IMPORTANCE {importance}
                    </span>
                  ) : null}
                </div>
                <MemoryCard
                  text={item.text}
                  type={item.type ?? "semantic"}
                  source={item.source}
                  updated={item.updated}
                  className={cn(
                    "max-w-none shadow-none ring-1 ring-border/35 transition-[box-shadow,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    isSelected && "ring-2 ring-brand/60",
                  )}
                  onEdit={onEdit ? () => onEdit(item) : undefined}
                  onForget={() => forget(item)}
                />
              </li>
            )
          })}
        </ul>
      )}

      {removed.length > 0 ? (
        <div className="s02-pop-in mt-3 grid gap-1.5 rounded-lg bg-muted/70 p-2.5 motion-reduce:animate-none">
          <p className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            Forgotten · {removed.length}
          </p>
          <ul className="grid gap-1">
            {removed.map((entry) => (
              <li key={entry.id} className="s02-pop-in flex min-w-0 items-center gap-2 motion-reduce:animate-none">
                <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
                  {entry.text}
                </span>
                <Button
                  variant="ghost"
                  size="xs"
                  aria-label={`Undo forgetting: ${entry.text}`}
                  onClick={() => undo(entry)}
                  className="min-h-11 sm:min-h-6"
                >
                  <ArrowCounterClockwise size={12} weight="light" aria-hidden data-icon="inline-start" />
                  Undo
                </Button>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  )
}

export { MemoryPanelPro }
