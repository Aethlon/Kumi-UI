import * as React from "react"

import { MemoryCard, type MemoryType } from "@/components/ui/memory-card"
import { SearchInput } from "@/components/ui/search-input"
import { cn } from "@/lib/utils"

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
  onForget,
  className,
}: {
  memories: MemoryItem[]
  placeholder?: string
  onForget?: (id: string) => void
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const visible = memories.filter((memory) =>
    memory.text.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div data-slot="memory-search" className={cn("flex w-full max-w-md flex-col gap-3", className)}>
      <SearchInput value={query} onValueChange={setQuery} placeholder={placeholder} />
      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
        {visible.length} {visible.length === 1 ? "MEMORY" : "MEMORIES"}
      </p>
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
      {visible.length === 0 ? (
        <p className="rounded-xl bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground">
          No memories match “{query}”.
        </p>
      ) : null}
    </div>
  )
}

export { MemorySearch }
export type { MemoryItem }
