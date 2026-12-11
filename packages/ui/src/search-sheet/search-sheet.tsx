import * as React from "react"
import { SearchIcon as MagnifyingGlass } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "../sheet/sheet"
import { searchSheetVariants, type SearchSheetVariantProps } from "./search-sheet.variants"
import type { SearchSheetProps, SearchSheetResult } from "./search-sheet.types"

const DEFAULT_RESULTS: SearchSheetResult[] = [
  { id: "relay-0420", title: "Relay 0420", meta: "RELAY-0420 / ACTIVE" },
  { id: "relay-0421", title: "Relay 0421", meta: "RELAY-0421 / ACTIVE" },
  { id: "channel-alerts", title: "Channel alerts", meta: "WORKSPACE / ALERTS" },
  { id: "telemetry-view", title: "Telemetry view", meta: "VIEW / TELEMETRY" },
]

function SearchSheet({
  results,
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  onSelect,
  onQueryChange,
  triggerLabel = "Search",
  placeholder = "Search relays, channels, views...",
  title = "Search",
  description = "Find a relay, channel or view.",
  side = "bottom",
  id,
  className,
  variant,
  size,
}: SearchSheetProps & SearchSheetVariantProps) {
  const all = results ?? DEFAULT_RESULTS
  const [internalOpen, setInternalOpen] = React.useState(defaultOpen)
  const [query, setQuery] = React.useState("")
  const open = openProp ?? internalOpen

  function setOpen(next: boolean) {
    if (openProp === undefined) setInternalOpen(next)
    onOpenChange?.(next)
    if (!next) setQuery("")
  }

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return all
    return all.filter(
      (result) => result.title.toLowerCase().includes(q) || (result.meta ?? "").toLowerCase().includes(q),
    )
  }, [all, query])

  function handleSelect(result: SearchSheetResult) {
    onSelect?.(result.id, result)
    setOpen(false)
  }

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            type="button"
            data-slot="search-sheet"
            id={id}
            variant={variant === "quiet" ? "ghost" : "outline"}
            size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
            className={cn(searchSheetVariants({ variant, size }), "max-sm:min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50", className)}
          />
        }
      >
        <MagnifyingGlass size={16} weight="light" aria-hidden className="shrink-0" />
        <span className="min-w-0 truncate">{triggerLabel}</span>
      </SheetTrigger>
      <SheetContent side={side} className="data-[side=bottom]:max-h-[85vh] data-[side=top]:max-h-[85vh]">
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
          <SheetDescription>{description}</SheetDescription>
        </SheetHeader>
        <div className="grid min-h-0 flex-1 gap-3 px-4 pb-4">
          <div className="relative">
            <MagnifyingGlass
              size={16}
              weight="light"
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              value={query}
              autoFocus
              onChange={(event) => {
                setQuery(event.target.value)
                onQueryChange?.(event.target.value)
              }}
              placeholder={placeholder}
              aria-label="Search query"
              className="h-11 pl-9"
            />
          </div>
          <div className="min-h-0 overflow-y-auto overscroll-contain" role="listbox" aria-label="Search results">
            {filtered.length === 0 ? (
              <p className="px-1 py-6 text-center text-sm font-normal text-muted-foreground">
                No results for <span className="font-dotmatrix text-xs text-foreground">{query}</span>
              </p>
            ) : (
              <ul className="grid gap-0.5">
                {filtered.map((result) => (
                  <li key={result.id}>
                    <button
                      type="button"
                      role="option"
                      aria-selected="false"
                      onClick={() => handleSelect(result)}
                      className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent/80 focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50"
                    >
                      {result.icon}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-normal text-foreground">{result.title}</span>
                        {result.meta ? (
                          <span className="block truncate font-dotmatrix text-xs text-muted-foreground">{result.meta}</span>
                        ) : null}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}

export { SearchSheet }
