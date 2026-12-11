import * as React from "react"
import { ChevronRightIcon as CaretRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { smartListVariants, type SmartListVariantProps } from "./smart-list.variants"
import type { SmartListItem, SmartListProps } from "./smart-list.types"

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function SmartList({
  items,
  title,
  meta,
  sorted = true,
  selectedId: selectedProp,
  defaultSelectedId,
  onSelect,
  emptyMessage = "No items to rank yet.",
  variant,
  className,
  children,
  ...props
}: SmartListProps & SmartListVariantProps) {
  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(
    defaultSelectedId,
  )

  const ranked = React.useMemo(() => {
    const copy = [...items]
    if (sorted) copy.sort((a, b) => clamp01(b.score) - clamp01(a.score))
    return copy
  }, [items, sorted])

  const selectedId = selectedProp ?? internalSelected ?? ranked[0]?.id

  function select(item: SmartListItem) {
    if (selectedProp === undefined) setInternalSelected(item.id)
    onSelect?.(item)
  }

  return (
    <div
      data-slot="smart-list"
      className={cn(smartListVariants({ variant }), className)}
      {...props}
    >
      {title || meta ? (
        <div className="flex items-baseline justify-between gap-3 px-1">
          {title ? (
            <p className="min-w-0 truncate text-sm font-normal text-foreground">{title}</p>
          ) : (
            <span />
          )}
          {meta ? (
            <span className="shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
              {meta}
            </span>
          ) : null}
        </div>
      ) : null}

      {ranked.length === 0 ? (
        <p className="px-1 py-2 text-sm font-normal text-muted-foreground">{emptyMessage}</p>
      ) : (
        <ol className="flex flex-col gap-1.5" aria-label={title ?? "Ranked items"}>
          {ranked.map((item, index) => {
            const pct = Math.round(clamp01(item.score) * 100)
            const selected = item.id === selectedId
            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-slot="smart-list-item"
                  data-selected={selected || undefined}
                  aria-pressed={selected}
                  onClick={() => select(item)}
                  className={cn(
                    "flex w-full min-w-0 items-center gap-3 rounded-lg border px-3 py-2.5 text-left outline-none transition-[background-color,border-color,transform] duration-200 ease-[var(--ease-snappy)] pointer-coarse:min-h-11 active:scale-[0.99] focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100",
                    selected
                      ? "border-border bg-accent text-foreground"
                      : "border-transparent text-foreground hover:bg-accent/60 active:bg-accent",
                  )}
                >
                  <span className="w-7 shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    #{index + 1}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal">{item.title}</span>
                    {item.description ? (
                      <span className="block truncate text-xs font-normal text-muted-foreground">
                        {item.description}
                      </span>
                    ) : null}
                  </span>
                  {item.tag ? (
                    <span className="hidden shrink-0 rounded-full bg-muted px-2 py-0.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase sm:inline-flex">
                      {item.tag}
                    </span>
                  ) : null}
                  {item.meta ? (
                    <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase md:inline">
                      {item.meta}
                    </span>
                  ) : null}
                  <span className="flex shrink-0 items-center gap-2">
                    <span
                      aria-hidden
                      className="hidden h-1 w-14 overflow-hidden rounded-full bg-muted sm:block"
                    >
                      <span
                        className={cn(
                          "block h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                          pct >= 75 ? "bg-rx-emerald" : pct >= 50 ? "bg-brand" : "bg-rx-amber",
                        )}
                        style={{ width: `${pct}%` }}
                      />
                    </span>
                    <span className="font-dotmatrix text-xs text-foreground tabular-nums">
                      {pct}%
                    </span>
                  </span>
                  <CaretRight
                    size={14}
                    weight="light"
                    aria-hidden
                    className="shrink-0 text-muted-foreground"
                  />
                </button>
              </li>
            )
          })}
        </ol>
      )}
      {children}
    </div>
  )
}

export { SmartList }
