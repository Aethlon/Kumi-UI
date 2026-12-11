import { Checks } from "@phosphor-icons/react"

import { CheckIcon, Loader2Icon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { ChatBubble } from "../chat-bubble/chat-bubble"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageFooter,
  MessageHeader,
} from "../message/message"
import { userMessageVariants, type UserMessageVariantProps } from "./user-message.variants"
import type { UserMessageProps, UserMessageStatus } from "./user-message.types"

const statusLabels: Record<UserMessageStatus, string> = {
  sending: "Sending",
  sent: "Sent",
  delivered: "Delivered",
  read: "Read",
}

function deriveInitials(author: string) {
  const letters = author
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
  return letters || "YO"
}

function StatusIcon({ status }: { status: UserMessageStatus }) {
  if (status === "sending") {
    return (
      <Loader2Icon
        aria-hidden
        className="size-3.5 animate-spin text-muted-foreground motion-reduce:animate-none"
      />
    )
  }
  if (status === "sent") {
    return <CheckIcon aria-hidden className="size-3.5 text-muted-foreground" />
  }
  if (status === "delivered") {
    return <Checks aria-hidden size={14} weight="light" className="text-muted-foreground" />
  }
  return <Checks aria-hidden size={14} weight="light" className="text-brand" />
}

function UserMessage({
  author = "You",
  time,
  initials,
  status,
  meta,
  variant,
  className,
  children,
  ...props
}: UserMessageProps & UserMessageVariantProps) {
  return (
    <div
      data-slot="user-message"
      data-status={status}
      className={cn(userMessageVariants({ variant }), className)}
      {...props}
    >
      <Message align="end">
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
          <ChatBubble tone="user">{children}</ChatBubble>
          {status || meta ? (
            <MessageFooter>
              {status ? (
                <>
                  <span
                    key={status}
                    data-slot="user-message-status-icon"
                    data-status={status}
                    className="s02-pop-in inline-flex items-center"
                  >
                    <StatusIcon status={status} />
                  </span>
                  <span className="sr-only">{statusLabels[status]}</span>
                </>
              ) : null}
              {meta}
            </MessageFooter>
          ) : null}
        </MessageContent>
      </Message>
    </div>
  )
}

export { UserMessage }
