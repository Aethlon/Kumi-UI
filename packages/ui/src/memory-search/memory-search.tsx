import * as React from "react"

import { MemoryCard, type MemoryType } from "../memory-card/memory-card"
import { SearchInput } from "../search-input/search-input"
import { cn } from "@kumi/utils"

interface MemoryItem {
  id: string
  text: string
  type?: MemoryType
  source?: string
  updated?: string
}

function MemorySearch({
  memories,
  placeholder = "Search memory…",
  query: controlledQuery,
  defaultQuery = "",
  onQueryChange,
  onForget,
  className,
}: {
  memories: MemoryItem[]
  placeholder?: string
  /** Controlled query. Omit for uncontrolled (see defaultQuery). */
  query?: string
  defaultQuery?: string
  onQueryChange?: (query: string) => void
  onForget?: (id: string) => void
  className?: string
}) {
  const [internalQuery, setInternalQuery] = React.useState(defaultQuery)
  const query = controlledQuery ?? internalQuery

  function setQuery(next: string) {
    if (controlledQuery === undefined) setInternalQuery(next)
    onQueryChange?.(next)
  }

  const visible = memories.filter((memory) =>
    memory.text.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div
      data-slot="memory-search"
      data-query={query || undefined}
      className={cn("flex w-full max-w-md flex-col gap-3", className)}
    >
      <SearchInput value={query} onValueChange={setQuery} placeholder={placeholder} />
      <p
        aria-live="polite"
        className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
      >
        {visible.length} {visible.length === 1 ? "MEMORY" : "MEMORIES"}
      </p>
      <div key={query} className="grid gap-3 motion-safe:s02-list-in">
        {visible.map((memory) => (
          <MemoryCard
            key={memory.id}
            text={memory.text}
            type={memory.type}
            source={memory.source}
            updated={memory.updated}
            onForget={onForget ? () => onForget(memory.id) : undefined}
          />
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="rounded-xl bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground motion-safe:s02-dialog-in">
          No memories match “{query}”.
        </p>
      ) : null}
    </div>
  )
}

export { MemorySearch }
export type { MemoryItem }
