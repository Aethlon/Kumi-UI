import * as React from "react"
import { ChevronDownIcon as CaretDown, XIcon as X } from "@kumi/icons"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { SendButton } from "../send-button/send-button"
import { cn } from "@kumi/utils"

interface CommentThreadMessage {
  id: string
  author: string
  createdAt: string
  text: string
  status?: string
}

function CommentThread({
  title = "Comment",
  messages,
  currentUser,
  onReply,
  onClose,
  replyPlaceholder = "Reply…",
  className,
}: {
  title?: string
  messages: CommentThreadMessage[]
  currentUser?: string
  onReply?: (text: string) => Promise<void> | void
  onClose?: () => void
  replyPlaceholder?: string
  className?: string
}) {
  const [draft, setDraft] = React.useState("")
  const [pending, setPending] = React.useState(false)
  const [openStatusIds, setOpenStatusIds] = React.useState<string[]>([])
  const baseId = React.useId().replace(/[^a-zA-Z0-9_-]/g, "")

  function toggleStatus(id: string) {
    setOpenStatusIds((current) =>
      current.includes(id)
        ? current.filter((openId) => openId !== id)
        : [...current, id],
    )
  }

  async function submit() {
    const text = draft.trim()
    if (!text || pending || !onReply) return
    setDraft("")
    setPending(true)
    try {
      await onReply(text)
    } finally {
      setPending(false)
    }
  }

  return (
    <section
      data-slot="comment-thread"
      aria-label={title}
      className={cn(
        "flex w-full max-w-md flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] motion-safe:s02-dialog-in",
        className,
      )}
    >
      <div className="flex items-center gap-2">
        <h3 className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </h3>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {messages.length}
        </span>
        {onClose ? (
          <Button
            variant="ghost"
            size="icon-xs"
            aria-label="Close comment"
            onClick={onClose}
            className="min-h-11 min-w-11 shrink-0 sm:min-h-9 sm:min-w-9"
          >
            <X size={14} weight="light" />
          </Button>
        ) : null}
      </div>

      <div className="s02-list-in flex flex-col gap-4">
        {messages.map((message) => {
          const isCurrentUser =
            currentUser !== undefined && message.author === currentUser
          const statusOpen = openStatusIds.includes(message.id)
          const statusRegionId = `comment-status-${baseId}-${message.id}`
          return (
            <article key={message.id} data-slot="comment-thread-message" className="flex flex-col gap-1">
              <div className="flex items-baseline gap-2">
                <span className="min-w-0 truncate font-dotmatrix text-xs text-foreground">
                  {message.author}
                </span>
                {isCurrentUser ? (
                  <span className="shrink-0 rounded-md bg-brand/10 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-brand">
                    YOU
                  </span>
                ) : null}
                <span className="ml-auto shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {message.createdAt}
                </span>
              </div>
              <p className="text-sm font-normal whitespace-pre-wrap text-muted-foreground">
                {message.text}
              </p>
              {message.status ? (
                <div className="mt-1">
                  <button
                    type="button"
                    aria-expanded={statusOpen}
                    aria-controls={statusRegionId}
                    onClick={() => toggleStatus(message.id)}
                    className="inline-flex min-h-9 max-w-full items-center gap-1.5 rounded-md px-2 py-1.5 outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/60 focus-visible:ring-3 focus-visible:ring-ring/50 active:bg-accent active:scale-[0.98]"
                  >
                    <CaretDown
                      size={12}
                      weight="light"
                      aria-hidden
                      className={cn(
                        "shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]",
                        statusOpen ? "rotate-0" : "-rotate-90",
                      )}
                    />
                    <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                      {message.status}
                    </span>
                  </button>
                  <div
                    id={statusRegionId}
                    data-slot="comment-thread-status"
                    data-open={statusOpen || undefined}
                    aria-hidden={!statusOpen}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      statusOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0 invisible",
                    )}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <div className="mt-1.5 ml-1 border-l border-border/30 pl-3">
                        <p className="text-xs font-normal text-muted-foreground">
                          STATUS · {message.status}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}
            </article>
          )
        })}

        {pending ? (
          <div
            data-slot="comment-thread-thinking"
            role="status"
            aria-label="Thinking"
            className="flex items-center gap-2.5"
          >
            <span className="font-dotmatrix text-[0.65rem] text-brand">THINKING</span>
            <span aria-hidden className="shimmer-surface h-2 w-28 rounded-full" />
          </div>
        ) : null}
      </div>

      {onReply ? (
        <div className="flex items-center gap-2">
          <Input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault()
                void submit()
              }
            }}
            placeholder={replyPlaceholder}
            aria-label="Reply to comment"
            disabled={pending}
            className="min-w-0 flex-1"
          />
          <SendButton
            onSend={() => void submit()}
            disabled={pending || draft.trim().length === 0}
            className="shrink-0"
          />
        </div>
      ) : null}
    </section>
  )
}

export { CommentThread }
export type { CommentThreadMessage }
