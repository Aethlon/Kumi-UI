import * as React from "react"
import { CircleCheckIcon as CheckCircle } from "@kumi/icons"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Input } from "../input/input"
import { SendButton } from "../send-button/send-button"
import { cn } from "@kumi/utils"

type CommentKind = "comment" | "question" | "edit"
type CommentsFilter = "all" | "questions" | "edits"

interface PanelComment {
  id: string
  author: string
  text: string
  time: string
  kind: CommentKind
  resolved?: boolean
}

const KIND_LABEL: Record<CommentKind, string> = {
  comment: "COMMENT",
  question: "QUESTION",
  edit: "EDIT",
}

const KIND_BADGE_CLASS: Record<CommentKind, string | undefined> = {
  comment: undefined,
  question: "bg-rx-amber/15 text-rx-amber border-rx-amber/30",
  edit: "bg-brand/10 text-brand",
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  const value = parts
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
  return value || "?"
}

function CommentsPanel({
  title = "Comments",
  comments,
  onResolve,
  onSubmit,
  placeholder = "Add a comment…",
  className,
}: {
  title?: string
  comments: PanelComment[]
  onResolve?: (id: string) => void
  onSubmit?: (text: string) => void
  placeholder?: string
  className?: string
}) {
  const [filter, setFilter] = React.useState<CommentsFilter>("all")
  const [draft, setDraft] = React.useState("")
  const [locallyResolved, setLocallyResolved] = React.useState<string[]>([])

  const counts: Record<CommentsFilter, number> = {
    all: comments.length,
    questions: comments.filter((comment) => comment.kind === "question").length,
    edits: comments.filter((comment) => comment.kind === "edit").length,
  }

  const visible = comments.filter((comment) => {
    if (filter === "questions") return comment.kind === "question"
    if (filter === "edits") return comment.kind === "edit"
    return true
  })

  const tabs: { value: CommentsFilter; label: string }[] = [
    { value: "all", label: "All" },
    { value: "questions", label: "Questions" },
    { value: "edits", label: "Edits" },
  ]

  function resolve(id: string) {
    if (!locallyResolved.includes(id)) {
      setLocallyResolved((current) => [...current, id])
    }
    onResolve?.(id)
  }

  function submit() {
    const text = draft.trim()
    if (!text) return
    onSubmit?.(text)
    setDraft("")
  }

  return (
    <section
      data-slot="comments-panel"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in",
        className,
      )}
    >
      <div className="flex items-baseline gap-2">
        <h3 className="text-sm font-normal text-foreground">{title}</h3>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {comments.length}
        </span>
      </div>

      <div
        role="group"
        aria-label="Filter comments"
        className="inline-flex w-fit items-center gap-0.5 rounded-full bg-muted p-1"
      >
        {tabs.map((tab) => {
          const active = filter === tab.value
          return (
            <button
              key={tab.value}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(tab.value)}
              className={cn(
                "inline-flex min-h-11 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-normal whitespace-nowrap transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none select-none motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] sm:min-h-9",
                active
                  ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab.label}
              <span
                className={cn(
                  "font-dotmatrix text-[0.65rem] tabular-nums",
                  active ? "text-brand" : "text-muted-foreground",
                )}
              >
                {counts[tab.value]}
              </span>
            </button>
          )
        })}
      </div>

      <div key={filter} aria-live="polite" className="s02-list-in flex flex-col gap-1">
        {visible.length === 0 ? (
          <p className="py-4 text-center text-sm font-normal text-muted-foreground">
            {filter === "questions"
              ? "No questions yet."
              : filter === "edits"
                ? "No edits yet."
                : "No comments yet."}
          </p>
        ) : (
          visible.map((comment) => {
            const resolved = Boolean(comment.resolved) || locallyResolved.includes(comment.id)
            return (
              <div
                key={comment.id}
                data-slot="comments-panel-row"
                data-resolved={resolved || undefined}
                className={cn(
                  "flex items-start gap-2.5 rounded-xl px-2 py-2 transition-[background-color,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none hover:bg-muted/40",
                  resolved && "opacity-60",
                )}
              >
                <Avatar size="sm" aria-hidden>
                  <AvatarFallback>{initials(comment.author)}</AvatarFallback>
                </Avatar>
                <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                  <div className="flex items-center gap-2">
                    <span className="min-w-0 truncate text-sm font-normal text-foreground">
                      {comment.author}
                    </span>
                    <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                      {comment.time}
                    </span>
                    <Badge
                      variant="outline"
                      className={cn(
                        "ml-auto shrink-0 font-dotmatrix text-[0.6rem]",
                        KIND_BADGE_CLASS[comment.kind],
                      )}
                    >
                      {KIND_LABEL[comment.kind]}
                    </Badge>
                  </div>
                  <p className="line-clamp-2 text-sm font-normal text-muted-foreground">
                    {comment.text}
                  </p>
                  <div className="mt-1">
                    {resolved ? (
                      <span className="inline-flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
                        <CheckCircle size={14} weight="light" className="text-brand" />
                        Resolved
                      </span>
                    ) : (
                      <Button
                        variant="ghost"
                        size="xs"
                        onClick={() => resolve(comment.id)}
                        aria-label={`Resolve comment by ${comment.author}`}
                        className="min-h-11 sm:min-h-9"
                      >
                        Resolve
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {onSubmit ? (
        <div className="flex items-center gap-2 pt-1">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                submit()
              }
            }}
            placeholder={placeholder}
            aria-label="New comment"
            className="min-w-0 flex-1"
          />
          <SendButton onSend={submit} disabled={draft.trim().length === 0} className="shrink-0" />
        </div>
      ) : null}
    </section>
  )
}

export { CommentsPanel }
export type { CommentKind, CommentsFilter, PanelComment }
