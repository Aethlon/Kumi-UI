import * as React from "react"

import { SearchInput } from "../search-input/search-input"
import { cn } from "@kumi/utils"

interface ConversationSummary {
  id: string
  title: string
  preview?: string
  time?: string
  unread?: number
}

function ConversationList({
  conversations,
  activeId,
  defaultActiveId,
  onSelect,
  className,
}: {
  conversations: ConversationSummary[]
  activeId?: string
  defaultActiveId?: string
  onSelect?: (id: string) => void
  className?: string
}) {
  const [query, setQuery] = React.useState("")
  const [internal, setInternal] = React.useState(defaultActiveId)
  const current = activeId ?? internal

  const visible = conversations.filter((conversation) =>
    conversation.title.toLowerCase().includes(query.trim().toLowerCase()),
  )

  return (
    <div data-slot="conversation-list" className={cn("flex w-full flex-col gap-3", className)}>
      <SearchInput
        value={query}
        onValueChange={setQuery}
        placeholder="Search conversations…"
      />
      <ul className="s02-list-in flex flex-col gap-0.5">
        {visible.map((conversation) => {
          const active = conversation.id === current
          return (
            <li key={conversation.id}>
              <button
                type="button"
                data-slot="conversation-list-row"
                data-active={active || undefined}
                aria-current={active || undefined}
                onClick={() => {
                  if (activeId === undefined) setInternal(conversation.id)
                  onSelect?.(conversation.id)
                }}
                className={cn(
                  "flex min-h-11 w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-[background-color,color] duration-200 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent",
                  active ? "bg-muted" : "hover:bg-muted/60",
                )}
              >
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-sm",
                      active ? "font-normal text-foreground" : "font-normal text-foreground",
                    )}
                  >
                    {conversation.title}
                  </span>
                  {conversation.preview ? (
                    <span className="mt-0.5 block truncate text-xs font-normal text-muted-foreground">
                      {conversation.preview}
                    </span>
                  ) : null}
                </span>
                <span className="flex shrink-0 flex-col items-end gap-1">
                  {conversation.time ? (
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {conversation.time}
                    </span>
                  ) : null}
                  {conversation.unread ? (
                    <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-brand px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-brand-foreground">
                      <span className="sr-only">unread </span>
                      {conversation.unread}
                    </span>
                  ) : null}
                </span>
              </button>
            </li>
          )
        })}
        {visible.length === 0 ? (
          <li className="px-3 py-6 text-center text-sm font-normal text-muted-foreground">
            No conversations match “{query}”.
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export { ConversationList }
export type { ConversationSummary }
