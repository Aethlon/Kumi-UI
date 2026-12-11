import * as React from "react"
import {
  ChatCircleIcon as ChatCircle,
  CircleCheckIcon as CheckCircle,
  FileCodeIcon as FileCode,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { reviewThreadsVariants, type ReviewThreadsVariantProps } from "./review-threads.variants"

export interface ReviewThread {
  /** Stable thread identifier. */
  id: string
  /** Thread author display name. */
  authorName: string
  /** Avatar fallback initials. Derived from the name when omitted. */
  authorInitials?: string
  /** File the thread is anchored to, e.g. "src/cart.ts". */
  file?: string
  /** Line number the thread is anchored to. */
  line?: number
  /** Thread body text. */
  body: string
  /** Whether the thread is resolved. */
  resolved: boolean
  /** Number of replies in the thread. */
  repliesCount?: number
}

export interface ReviewThreadsProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onToggle"> {
  /** List title. */
  title?: string
  /** Threads to render; seeds the internal resolved state. */
  threads: ReviewThread[]
  /** Called when a resolve toggle is pressed, after local state updates. */
  onToggleResolve?: (id: string, resolved: boolean) => void
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function ReviewThreads({
  title = "Review threads",
  threads: initialThreads,
  onToggleResolve,
  variant,
  size,
  className,
  ...props
}: ReviewThreadsProps & ReviewThreadsVariantProps) {
  const [threads, setThreads] = React.useState(initialThreads)
  const openCount = threads.filter((thread) => !thread.resolved).length
  const resolvedCount = threads.length - openCount

  const toggle = (id: string, next: boolean) => {
    setThreads((current) => current.map((thread) => (thread.id === id ? { ...thread, resolved: next } : thread)))
    onToggleResolve?.(id, next)
  }

  return (
    <div data-slot="review-threads" className={cn(reviewThreadsVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChatCircle size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums text-muted-foreground">
          {openCount} OPEN · {resolvedCount} RESOLVED
        </p>
      </div>

      {threads.length > 0 ? (
        <ul className="flex flex-col gap-3">
          {threads.map((thread) => (
            <li
              key={thread.id}
              data-resolved={thread.resolved ? "true" : "false"}
              className={cn(
                "flex flex-col gap-2 rounded-lg border border-border/35 bg-muted/30 p-3 transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                thread.resolved && "opacity-60",
              )}
            >
              <div className="flex min-w-0 items-center gap-2">
                <Avatar size="sm" aria-hidden>
                  <AvatarFallback>{thread.authorInitials ?? initialsOf(thread.authorName)}</AvatarFallback>
                </Avatar>
                <p className="min-w-0 truncate text-xs font-normal text-foreground">{thread.authorName}</p>
                {thread.resolved ? (
                  <Badge variant="outline" className="ml-auto shrink-0 gap-1 text-rx-emerald">
                    <CheckCircle size={12} weight="light" aria-hidden />
                    <span className="font-normal">Resolved</span>
                  </Badge>
                ) : (
                  <Badge variant="outline" className="ml-auto shrink-0 text-rx-amber">
                    <span className="font-normal">Open</span>
                  </Badge>
                )}
              </div>

              {thread.file ? (
                <p className="flex min-w-0 items-center gap-1 font-dotmatrix text-xs text-muted-foreground">
                  <FileCode size={14} weight="light" aria-hidden className="shrink-0" />
                  <span className="truncate">
                    {thread.file}
                    {thread.line !== undefined ? <span className="tabular-nums">:{thread.line}</span> : null}
                  </span>
                </p>
              ) : null}

              <p className="text-xs leading-relaxed font-normal text-foreground">{thread.body}</p>

              <div className="flex items-center justify-between gap-2">
                <p className="font-dotmatrix text-xs tabular-nums text-muted-foreground">
                  {thread.repliesCount !== undefined ? `${thread.repliesCount} REPLIES` : null}
                </p>
                <button
                  type="button"
                  aria-pressed={thread.resolved}
                  aria-label={`${thread.resolved ? "Reopen" : "Resolve"} thread by ${thread.authorName}`}
                  onClick={() => toggle(thread.id, !thread.resolved)}
                  className="inline-flex min-h-11 items-center gap-1 rounded-md border border-border/35 bg-card px-3 text-xs font-normal text-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none motion-reduce:active:scale-100"
                >
                  <CheckCircle size={14} weight="light" aria-hidden />
                  {thread.resolved ? "Reopen" : "Resolve"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No review threads yet.</p>
      )}
    </div>
  )
}

export { ReviewThreads }
