import * as React from "react"
import { ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

interface ThreadListReply {
  id?: string
  author: string
  text: string
  time: string
}

interface ThreadListThread {
  id: string
  author: string
  text: string
  time: string
  replies?: ThreadListReply[]
}

function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const value = parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
  return value || "?"
}

function InitialAvatar({
  author,
  size = "default",
}: {
  author: string
  size?: "default" | "sm"
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full bg-muted font-normal text-muted-foreground select-none",
        size === "sm" ? "size-7 text-[0.65rem]" : "size-8 text-xs",
      )}
    >
      {initials(author)}
    </span>
  )
}

function ThreadListItem({
  thread,
  expanded: expandedProp,
  defaultExpanded = false,
  onToggle,
  className,
}: {
  thread: ThreadListThread
  expanded?: boolean
  defaultExpanded?: boolean
  onToggle?: (id: string, expanded: boolean) => void
  className?: string
}) {
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded)
  const expanded = expandedProp ?? internalExpanded
  const replies = thread.replies ?? []
  const replyCount = replies.length
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")
  const repliesRegionId = `thread-replies-${baseId}`

  function toggle() {
    const next = !expanded
    if (expandedProp === undefined) setInternalExpanded(next)
    onToggle?.(thread.id, next)
  }

  return (
    <div
      data-slot="thread-list-item"
      data-open={expanded || undefined}
      className={cn("flex w-full min-w-0 flex-col", className)}
    >
      <div className="flex items-start gap-3">
        <InitialAvatar author={thread.author} />
        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex items-baseline gap-2">
            <span className="min-w-0 truncate text-sm font-normal text-foreground">
              {thread.author}
            </span>
            <span className="ml-auto shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
              {thread.time}
            </span>
          </div>
          <p className="mt-0.5 text-sm font-normal text-muted-foreground">
            {thread.text}
          </p>
          {replyCount > 0 ? (
            <button
              type="button"
              aria-expanded={expanded}
              aria-controls={repliesRegionId}
              onClick={toggle}
              className="mt-1 inline-flex min-h-11 w-fit items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 font-dotmatrix text-xs text-muted-foreground outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none"
            >
              <CaretDown
                size={12}
                weight="light"
                aria-hidden
                className={cn(
                  "shrink-0 transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  expanded ? "rotate-0" : "-rotate-90",
                )}
              />
              <span>
                {replyCount} {replyCount === 1 ? "reply" : "replies"}
              </span>
            </button>
          ) : null}
        </div>
      </div>

      {replyCount > 0 ? (
        <div
          id={repliesRegionId}
          data-slot="thread-list-replies"
          data-open={expanded || undefined}
          inert={!expanded}
          className={cn(
            "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            expanded ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="mt-3 ml-4 flex flex-col gap-3 border-l border-border/30 pl-4">
              {replies.map((reply, index) => (
                <div
                  key={reply.id ?? `${reply.author}-${index}`}
                  data-slot="thread-list-reply"
                  style={{ transitionDelay: expanded ? `${index * 40}ms` : "0ms" }}
                  className={cn(
                    "flex items-start gap-2.5 transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    expanded ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0",
                  )}
                >
              <InitialAvatar author={reply.author} size="sm" />
              <div className="flex min-w-0 flex-1 flex-col">
                <div className="flex items-baseline gap-2">
                  <span className="min-w-0 truncate text-sm font-normal text-foreground">
                    {reply.author}
                  </span>
                  <span className="ml-auto shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                    {reply.time}
                  </span>
                </div>
                <p className="mt-0.5 text-sm font-normal text-muted-foreground">
                  {reply.text}
                </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  )
}

function ThreadList({
  threads,
  expandedIds: expandedIdsProp,
  defaultExpandedIds,
  onExpandedChange,
  className,
}: {
  threads: ThreadListThread[]
  expandedIds?: string[]
  defaultExpandedIds?: string[]
  onExpandedChange?: (ids: string[]) => void
  className?: string
}) {
  const [internalExpandedIds, setInternalExpandedIds] = React.useState<string[]>(() => {
    if (defaultExpandedIds) return defaultExpandedIds
    const first = threads.find((thread) => (thread.replies?.length ?? 0) > 0)
    return first ? [first.id] : []
  })
  const expandedIds = expandedIdsProp ?? internalExpandedIds

  function handleToggle(id: string, expanded: boolean) {
    const next = expanded
      ? Array.from(new Set([...expandedIds, id]))
      : expandedIds.filter((expandedId) => expandedId !== id)
    if (expandedIdsProp === undefined) setInternalExpandedIds(next)
    onExpandedChange?.(next)
  }

  return (
    <div data-slot="thread-list" className={cn("flex w-full flex-col gap-5", className)}>
      {threads.map((thread) => (
        <ThreadListItem
          key={thread.id}
          thread={thread}
          expanded={expandedIds.includes(thread.id)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  )
}

export { ThreadList, ThreadListItem }
export type { ThreadListReply, ThreadListThread }
