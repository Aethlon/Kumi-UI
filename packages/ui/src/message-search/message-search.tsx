import * as React from "react"
import { SearchIcon as MagnifyingGlass, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { messageSearchVariants, type MessageSearchVariantProps } from "./message-search.variants"
import type { MessageSearchProps } from "./message-search.types"

function MessageSearch({
  messages = [],
  label = "Search messages",
  placeholder = "Search messages…",
  query: controlledQuery,
  defaultQuery = "",
  onQueryChange,
  onJump,
  noResultsLabel = "No messages match your search.",
  emptyLabel = "No messages to search yet.",
  variant,
  size,
  className,
  children,
  ...props
}: MessageSearchProps & MessageSearchVariantProps) {
  const [internalQuery, setInternalQuery] = React.useState(defaultQuery)
  const query = controlledQuery ?? internalQuery

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return messages
    return messages.filter(
      (message) =>
        message.text.toLowerCase().includes(needle) ||
        (message.author?.toLowerCase().includes(needle) ?? false),
    )
  }, [messages, query])

  function setQuery(next: string) {
    if (controlledQuery === undefined) setInternalQuery(next)
    onQueryChange?.(next)
  }

  const filtering = query.trim().length > 0

  return (
    <div data-slot="message-search" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      <div className="flex items-center gap-2">
        <div className="relative min-w-0 flex-1">
          <MagnifyingGlass
            size={16}
            weight="light"
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            type="text"
            inputMode="search"
            aria-label={label}
            data-slot="message-search-input"
            placeholder={placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                event.preventDefault()
                setQuery("")
              }
            }}
            className="min-h-11 pr-10 pl-9 sm:min-h-9"
          />
          {query ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              data-slot="message-search-clear"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1 size-11 -translate-y-1/2 text-muted-foreground transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground active:scale-[0.98] motion-reduce:transition-none sm:size-8"
            >
              <X size={14} weight="light" aria-hidden />
            </Button>
          ) : null}
        </div>

        {/* Keyed by count: a changed total re-pops so the delta is never
            left ambiguous; reduced motion collapses it instantly. */}
        <Badge
          key={results.length}
          variant="outline"
          className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums s02-check-pop"
        >
          {results.length} {filtering ? (results.length === 1 ? "RESULT" : "RESULTS") : "MESSAGES"}
        </Badge>
      </div>

      {messages.length === 0 ? (
        <p
          data-slot="message-search-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground s02-overlay-in"
        >
          {emptyLabel}
        </p>
      ) : results.length === 0 ? (
        <p
          data-slot="message-search-no-results"
          role="status"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground s02-overlay-in"
        >
          {noResultsLabel}
        </p>
      ) : (
        <ul data-slot="message-search-results" className="flex flex-col gap-1.5 s02-list-in">
          {results.map((message) => (
            <li key={message.id}>
              <button
                type="button"
                data-slot="message-search-result"
                aria-label={`Jump to message: ${message.text}`}
                onClick={() => onJump?.(message)}
                className={cn(messageSearchVariants({ variant, size }))}
              >
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  {message.author ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">{message.author}</span>
                  ) : null}
                  <span data-slot="message-search-text" className="line-clamp-2 text-sm font-normal text-foreground">
                    {message.text}
                  </span>
                </span>
                {message.meta ? (
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {message.meta}
                  </span>
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

export { MessageSearch }
