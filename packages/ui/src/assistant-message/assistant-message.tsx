import { cn } from "@kumi/utils"

import { ChatBubble } from "../chat-bubble/chat-bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "../message/message"
import { assistantMessageVariants, type AssistantMessageVariantProps } from "./assistant-message.variants"
import type { AssistantMessageProps } from "./assistant-message.types"

function deriveInitials(author: string) {
  const letters = author
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
  return letters || "AM"
}

function AssistantMessage({
  author = "Assistant",
  time,
  initials,
  streaming = false,
  meta,
  variant,
  className,
  children,
  ...props
}: AssistantMessageProps & AssistantMessageVariantProps) {
  return (
    <div
      data-slot="assistant-message"
      data-streaming={streaming || undefined}
      className={cn(assistantMessageVariants({ variant }), className)}
      {...props}
    >
      <Message>
        <MessageAvatar label={author}>{initials ?? deriveInitials(author)}</MessageAvatar>
        <MessageContent>
          <MessageHeader>
            <span className="text-foreground/80">{author}</span>
            {time ? (
              <>
                <span aria-hidden>·</span>
                <span className="font-dotmatrix">{time}</span>
              </>
            ) : null}
          </MessageHeader>
          <ChatBubble tone="assistant">
            {children}
            {streaming ? (
              <>
                <span
                  aria-hidden
                  className="ml-1 inline-block h-3.5 w-1.5 rounded-[2px] bg-brand/70 align-middle transition-[background-color] duration-200 ease-[var(--ease-snappy)] motion-safe:animate-pulse motion-reduce:transition-none"
                />
                <span className="sr-only">Streaming</span>
              </>
            ) : null}
          </ChatBubble>
          {meta ? <MessageFooter>{meta}</MessageFooter> : null}
        </MessageContent>
      </Message>
    </div>
  )
}

export { AssistantMessage }
