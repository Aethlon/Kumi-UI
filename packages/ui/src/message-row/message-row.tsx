import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Message, MessageAvatar, MessageContent, MessageFooter, MessageHeader } from "../message/message"
import { messageRowVariants, type MessageRowVariantProps } from "./message-row.variants"
import type { MessageRowProps } from "./message-row.types"

function deriveInitials(author: string) {
  const letters = author
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
  return letters || "M"
}

function MessageRow({
  align = "start",
  author,
  time,
  initials,
  avatar,
  bubbleVariant,
  footer,
  variant,
  className,
  children,
  ...props
}: MessageRowProps & MessageRowVariantProps) {
  return (
    <div
      data-slot="message-row"
      data-align={align}
      data-has-footer={footer ? true : undefined}
      className={cn(messageRowVariants({ variant }), className)}
      {...props}
    >
      <Message align={align}>
        {avatar ?? (
          <MessageAvatar label={author}>{initials ?? deriveInitials(author ?? "Message")}</MessageAvatar>
        )}
        <MessageContent>
          {author || time ? (
            /* Keyed by author+time: a header change fades instead of snapping;
               reduced motion collapses it instantly. Long senders truncate
               instead of pushing the timestamp off a 390px screen. */
            <MessageHeader key={`${author ?? ""}:${time ?? ""}`} className="min-w-0 s02-overlay-in">
              {author ? <span className="min-w-0 truncate text-foreground/80">{author}</span> : null}
              {author && time ? <span aria-hidden className="shrink-0">·</span> : null}
              {time ? <span className="shrink-0 font-dotmatrix tabular-nums">{time}</span> : null}
            </MessageHeader>
          ) : null}
          <Bubble
            variant={bubbleVariant ?? (align === "end" ? "default" : "secondary")}
            align={align}
          >
            <BubbleContent>{children}</BubbleContent>
          </Bubble>
          {footer ? <MessageFooter>{footer}</MessageFooter> : null}
        </MessageContent>
      </Message>
    </div>
  )
}

export { MessageRow }
