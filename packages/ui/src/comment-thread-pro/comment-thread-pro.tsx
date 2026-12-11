import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  ChatCircleIcon as ChatCircle,
  PaperPlaneTiltIcon as PaperPlaneTilt,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Button } from "../button/button"
import { commentThreadProVariants, type CommentThreadProVariantProps } from "./comment-thread-pro.variants"

export interface ThreadProComment {
  /** Stable comment identifier. */
  id: string
  /** Author display name. */
  authorName: string
  /** Avatar fallback initials. Derived from the name when omitted. */
  authorInitials?: string
  /** Comment body. */
  body: string
  /** Human time label, e.g. "2h ago". */
  timeLabel?: string
  /** Nested replies. */
  children?: ThreadProComment[]
}

export interface CommentThreadProProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  /** List title. */
  title?: string
  /** Top-level comments; seeds internal state replies are appended to. */
  comments: ThreadProComment[]
  /** Display name used for locally posted replies. */
  currentUserName?: string
  /** Initials used for locally posted replies. Defaults to "You". */
  currentUserInitials?: string
  /** Called when a reply is posted, after local state updates. */
  onReply?: (parentId: string, body: string) => void
  /** Disables reply composers. */
  replyDisabled?: boolean
}

function initialsOf(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("")
}

function countComments(comments: ThreadProComment[]): number {
  return comments.reduce((sum, comment) => sum + 1 + countComments(comment.children ?? []), 0)
}

function appendReply(comments: ThreadProComment[], parentId: string, reply: ThreadProComment): ThreadProComment[] {
  return comments.map((comment) => {
    if (comment.id === parentId) {
      return { ...comment, children: [...(comment.children ?? []), reply] }
    }
    return comment.children ? { ...comment, children: appendReply(comment.children, parentId, reply) } : comment
  })
}

interface CommentRowProps {
  comment: ThreadProComment
  depth: number
  replyOpenId: string | null
  draft: string
  onToggleReply: (id: string) => void
  onDraftChange: (value: string) => void
  onSubmit: (id: string) => void
  replyDisabled?: boolean
}

function CommentRow({ comment, depth, replyOpenId, draft, onToggleReply, onDraftChange, onSubmit, replyDisabled }: CommentRowProps) {
  const open = replyOpenId === comment.id
  return (
    <li className="flex flex-col gap-2">
      <div className="flex min-w-0 items-start gap-2">
        <Avatar size="sm" aria-hidden>
          <AvatarFallback>{comment.authorInitials ?? initialsOf(comment.authorName)}</AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-baseline gap-x-2 text-xs font-normal">
            <span className="text-foreground">{comment.authorName}</span>
            {comment.timeLabel ? <span className="font-dotmatrix tabular-nums text-muted-foreground">{comment.timeLabel}</span> : null}
          </p>
          <p className="mt-0.5 text-xs leading-relaxed font-normal text-foreground">{comment.body}</p>
          {!replyDisabled ? (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? `Cancel reply to ${comment.authorName}` : `Reply to ${comment.authorName}`}
              onClick={() => onToggleReply(comment.id)}
              className="mt-1 inline-flex min-h-11 items-center gap-1 rounded-md px-2 text-xs font-normal text-muted-foreground transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:transition-none"
            >
              {open ? <ArrowCounterClockwise size={12} weight="light" aria-hidden /> : <ChatCircle size={12} weight="light" aria-hidden />}
              {open ? "Cancel" : "Reply"}
            </button>
          ) : null}
        </div>
      </div>

      <div
        data-open={open || undefined}
        data-slot="comment-reply-composer"
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          open ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
        <form
          aria-hidden={!open || undefined}
          ref={(node) => {
            if (node) node.inert = !open
          }}
          className="ml-8 flex flex-col gap-2 pt-1"
          onSubmit={(event) => {
            event.preventDefault()
            onSubmit(comment.id)
          }}
        >
          <label className="sr-only" htmlFor={`reply-${comment.id}`}>
            Reply to {comment.authorName}
          </label>
          <textarea
            id={`reply-${comment.id}`}
            value={draft}
            onChange={(event) => onDraftChange(event.target.value)}
            rows={3}
            placeholder={`Reply to ${comment.authorName}…`}
            className="w-full rounded-lg border border-border/35 bg-background px-2.5 py-2 text-xs font-normal text-foreground placeholder:text-muted-foreground focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
          />
          <div className="flex items-center gap-2">
            <Button type="submit" size="sm" disabled={draft.trim().length === 0}>
              <PaperPlaneTilt data-icon="inline-start" size={14} weight="light" aria-hidden />
              Post reply
            </Button>
            <span className="font-dotmatrix text-xs tabular-nums text-muted-foreground">{draft.trim().length} CHARS</span>
          </div>
        </form>
        </div>
      </div>

      {comment.children && comment.children.length > 0 ? (
        <ul className="s02-list-in ml-4 flex flex-col gap-3 border-l border-border/35 pl-3">
          {comment.children.map((child) => (
            <CommentRow
              key={child.id}
              comment={child}
              depth={depth + 1}
              replyOpenId={replyOpenId}
              draft={draft}
              onToggleReply={onToggleReply}
              onDraftChange={onDraftChange}
              onSubmit={onSubmit}
              replyDisabled={replyDisabled}
            />
          ))}
        </ul>
      ) : null}
    </li>
  )
}

function CommentThreadPro({
  title = "Conversation",
  comments: initialComments,
  currentUserName = "You",
  currentUserInitials = "YO",
  onReply,
  replyDisabled,
  variant,
  size,
  className,
  ...props
}: CommentThreadProProps & CommentThreadProVariantProps) {
  const [comments, setComments] = React.useState(initialComments)
  const [replyOpenId, setReplyOpenId] = React.useState<string | null>(null)
  const [draft, setDraft] = React.useState("")

  const toggleReply = (id: string) => {
    setReplyOpenId((current) => (current === id ? null : id))
    setDraft("")
  }

  const submitReply = (parentId: string) => {
    const body = draft.trim()
    if (!body) return
    const reply: ThreadProComment = {
      id: `local-${parentId}-${countComments(comments) + 1}`,
      authorName: currentUserName,
      authorInitials: currentUserInitials,
      body,
      timeLabel: "now",
    }
    setComments((current) => appendReply(current, parentId, reply))
    onReply?.(parentId, body)
    setReplyOpenId(null)
    setDraft("")
  }

  return (
    <div data-slot="comment-thread-pro" className={cn(commentThreadProVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <ChatCircle size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p className="shrink-0 font-dotmatrix text-xs whitespace-nowrap tabular-nums text-muted-foreground">
          <span key={countComments(comments)} className="s02-overlay-in inline-block">{countComments(comments)} COMMENTS</span>
        </p>
      </div>

      {comments.length > 0 ? (
        <ul className="s02-list-in flex flex-col gap-4">
          {comments.map((comment) => (
            <CommentRow
              key={comment.id}
              comment={comment}
              depth={0}
              replyOpenId={replyOpenId}
              draft={draft}
              onToggleReply={toggleReply}
              onDraftChange={setDraft}
              onSubmit={submitReply}
              replyDisabled={replyDisabled}
            />
          ))}
        </ul>
      ) : (
        <p className="text-xs font-normal text-muted-foreground">No comments yet. Start the conversation below a change.</p>
      )}
    </div>
  )
}

export { CommentThreadPro }
