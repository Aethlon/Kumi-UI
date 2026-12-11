import * as React from "react"
import { SearchIcon as MagnifyingGlass, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { conversationSearchVariants, type ConversationSearchVariantProps } from "./conversation-search.variants"
import type { ConversationSearchProps } from "./conversation-search.types"

function ConversationSearch({
  conversations = [],
  label = "Search conversations",
  placeholder = "Search conversations…",
  query: controlledQuery,
  defaultQuery = "",
  onQueryChange,
  onSelect,
  noResultsLabel = "No conversations match your search.",
  emptyLabel = "No conversations yet.",
  variant,
  size,
  className,
  children,
  ...props
}: ConversationSearchProps & ConversationSearchVariantProps) {
  const [internalQuery, setInternalQuery] = React.useState(defaultQuery)
  const query = controlledQuery ?? internalQuery

  const results = React.useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return conversations
    return conversations.filter(
      (conversation) =>
        conversation.title.toLowerCase().includes(needle) ||
        (conversation.preview?.toLowerCase().includes(needle) ?? false),
    )
  }, [conversations, query])

  function setQuery(next: string) {
    if (controlledQuery === undefined) setInternalQuery(next)
    onQueryChange?.(next)
  }

  const filtering = query.trim().length > 0

  return (
    <div data-slot="conversation-search" className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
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
            data-slot="conversation-search-input"
            placeholder={placeholder}
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape" && query) {
                event.preventDefault()
                setQuery("")
              }
            }}
            className="min-h-11 pr-12 pl-9 sm:min-h-9"
          />
          {query ? (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              data-slot="conversation-search-clear"
              aria-label="Clear search"
              onClick={() => setQuery("")}
              className="absolute top-1/2 right-1 min-h-11 min-w-11 -translate-y-1/2 text-muted-foreground hover:text-foreground sm:min-h-9 sm:min-w-9"
            >
              <X size={14} weight="light" aria-hidden />
            </Button>
          ) : null}
        </div>

        <Badge variant="outline" aria-live="polite" className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums">
          {results.length} {filtering ? (results.length === 1 ? "RESULT" : "RESULTS") : "CHATS"}
        </Badge>
      </div>

      {conversations.length === 0 ? (
        <p
          data-slot="conversation-search-empty"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground motion-safe:s02-dialog-in"
        >
          {emptyLabel}
        </p>
      ) : results.length === 0 ? (
        <p
          data-slot="conversation-search-no-results"
          role="status"
          className="rounded-2xl border border-border/35 bg-background/85 px-4 py-6 text-center text-sm font-normal text-muted-foreground motion-safe:s02-dialog-in"
        >
          {noResultsLabel}
        </p>
      ) : (
        <ul data-slot="conversation-search-results" className="s02-list-in flex flex-col gap-1.5">
          {results.map((conversation) => (
            <li key={conversation.id}>
              <button
                type="button"
                data-slot="conversation-search-result"
                aria-label={`Open conversation: ${conversation.title}`}
                onClick={() => onSelect?.(conversation)}
                className={cn(conversationSearchVariants({ variant, size }))}
              >
                <span
                  aria-hidden
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted font-dotmatrix text-[0.7rem] text-muted-foreground"
                >
                  {conversation.title.slice(0, 2).toUpperCase()}
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <span data-slot="conversation-search-title" className="truncate text-sm font-normal text-foreground">
                    {conversation.title}
                  </span>
                  {conversation.preview ? (
                    <span className="truncate text-xs font-normal text-muted-foreground">{conversation.preview}</span>
                  ) : null}
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  {conversation.meta ? (
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {conversation.meta}
                    </span>
                  ) : null}
                  {conversation.unread && conversation.unread > 0 ? (
                    <Badge className="font-dotmatrix text-[0.65rem] tabular-nums">
                      {conversation.unread > 99 ? "99+" : conversation.unread}
                    </Badge>
                  ) : null}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}

      {children}
    </div>
  )
}

export { ConversationSearch }
