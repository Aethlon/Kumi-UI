import * as React from "react"
import { ArrowBendUpLeftIcon as ArrowBendUpLeft, ChevronDownIcon as CaretDown } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Button } from "../button/button"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { threadReplyVariants, type ThreadReplyVariantProps } from "./thread-reply.variants"
import type { ThreadReplyProps } from "./thread-reply.types"

function ThreadReply({
  className, variant, size, parentAuthor, parentText, message, sender, time, avatarLabel,
  replyCount, expanded, defaultExpanded = true, onExpandedChange, children, ...props
}: ThreadReplyProps & ThreadReplyVariantProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultExpanded)
  const open = expanded ?? uncontrolled
  function toggle() {
    const next = !open
    if (expanded === undefined) setUncontrolled(next)
    onExpandedChange?.(next)
  }
  const label = replyCount !== undefined ? `${replyCount} ${replyCount === 1 ? "reply" : "replies"}` : "Replies"
  const nestedId = React.useId()
  const toggleClassName =
    "min-h-11 border-border/35 px-3 text-muted-foreground transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground active:scale-[0.98] motion-reduce:transition-none sm:min-h-7"
  return (
    <div
      data-slot="thread-reply"
      data-state={open ? "open" : "closed"}
      data-open={open || undefined}
      data-closed={!open || undefined}
      className={cn(threadReplyVariants({ variant, size }), className)}
      {...props}
    >
      {parentText || parentAuthor ? (
        <p className="flex min-w-0 items-center gap-1.5 pl-1 text-xs font-normal text-muted-foreground">
          <ArrowBendUpLeft size={14} weight="light" className="shrink-0 text-brand" aria-hidden />
          <span className="min-w-0 truncate">
            {parentAuthor ? <span className="text-foreground/80">{parentAuthor}: </span> : null}
            <span>{parentText}</span>
          </span>
        </p>
      ) : null}
      <Message>
        {avatarLabel || sender ? <MessageAvatar label={sender}>{avatarLabel ?? sender?.slice(0, 2).toUpperCase()}</MessageAvatar> : null}
        <MessageContent>
          {sender || time ? (
            <MessageHeader>
              {sender ? <span className="text-foreground/80">{sender}</span> : null}
              {sender && time ? <span aria-hidden>\u00b7</span> : null}
              {time ? <span className="font-dotmatrix">{time}</span> : null}
            </MessageHeader>
          ) : null}
          <Bubble variant="secondary">
            <BubbleContent>{message}</BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
      {children ? (
        <div className="flex flex-col gap-1.5">
          <div className="pl-1">
            <Button type="button" variant="ghost" size="xs" aria-expanded={open} aria-controls={nestedId} onClick={toggle} className={toggleClassName}>
              <span aria-hidden className={cn("inline-flex transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-180")}>
                <CaretDown size={14} weight="light" data-icon="inline-start" />
              </span>
              {label}
            </Button>
          </div>
          <div
            id={nestedId}
            data-slot="thread-reply-nested"
            data-state={open ? "open" : "closed"}
            data-open={open || undefined}
            data-closed={!open || undefined}
            inert={!open}
            aria-hidden={!open}
            className={cn(
              "grid min-w-0 transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              open ? "opacity-100 [grid-template-rows:1fr]" : "opacity-0 [grid-template-rows:0fr]",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="relative ml-1 flex min-w-0 flex-col gap-2.5 border-l border-border/35 pl-4">
                <span aria-hidden className="absolute top-0 -left-px h-3 w-3 border-b border-l-0 border-border/35" />
                {children}
              </div>
            </div>
          </div>
        </div>
      ) : replyCount !== undefined ? (
        <div className="pl-1">
          <Button type="button" variant="ghost" size="xs" aria-expanded={open} onClick={toggle} className={toggleClassName}>
            <span aria-hidden className={cn("inline-flex transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none", open && "rotate-180")}>
              <CaretDown size={14} weight="light" data-icon="inline-start" />
            </span>
            {label}
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { ThreadReply }
