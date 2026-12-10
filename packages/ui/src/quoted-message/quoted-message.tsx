import { ArrowBendUpLeft } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Button } from "../button/button"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { quotedMessageVariants, type QuotedMessageVariantProps } from "./quoted-message.variants"
import type { QuotedMessageProps } from "./quoted-message.types"

function QuotedMessage({
  className, variant, size, quotedAuthor, quotedText, quotedTime, message, sender, time,
  avatarLabel, align = "start", onJump, jumpLabel = "Jump to original", children, ...props
}: QuotedMessageProps & QuotedMessageVariantProps) {
  return (
    <div data-slot="quoted-message" className={cn(quotedMessageVariants({ variant, size }), className)} {...props}>
      <Message align={align}>
        {avatarLabel || sender ? <MessageAvatar label={sender}>{avatarLabel ?? sender?.slice(0, 2).toUpperCase()}</MessageAvatar> : null}
        <MessageContent>
          {sender || time ? (
            <MessageHeader>
              {sender ? <span className="text-foreground/80">{sender}</span> : null}
              {sender && time ? <span aria-hidden>\u00b7</span> : null}
              {time ? <span className="font-dotmatrix">{time}</span> : null}
            </MessageHeader>
          ) : null}
          <Bubble variant="secondary" align={align}>
            <BubbleContent>
              <span className="flex min-w-0 flex-col gap-1.5">
                {quotedText || quotedAuthor ? (
                  <span data-slot="quoted-message-quote" className="flex min-w-0 flex-col gap-0.5 rounded-r-lg border-l-2 border-brand/60 bg-muted/60 px-2.5 py-1.5">
                    {quotedAuthor || quotedTime ? (
                      <span className="flex min-w-0 items-center gap-1.5 text-xs font-normal text-muted-foreground">
                        {quotedAuthor ? <span className="truncate text-foreground/80">{quotedAuthor}</span> : null}
                        {quotedTime ? <span className="shrink-0 font-dotmatrix text-[0.7rem]">{quotedTime}</span> : null}
                      </span>
                    ) : null}
                    <span className="line-clamp-2 min-w-0 wrap-break-word text-muted-foreground">{quotedText}</span>
                  </span>
                ) : null}
                <span className="min-w-0 wrap-break-word">{children ?? message}</span>
              </span>
            </BubbleContent>
          </Bubble>
          {onJump ? (
            <div className="flex px-1 group-data-[align=end]/message:justify-end">
              <Button type="button" variant="ghost" size="xs" onClick={onJump} className="border-border/35 text-muted-foreground hover:bg-accent hover:text-foreground">
                <ArrowBendUpLeft size={14} weight="light" data-icon="inline-start" aria-hidden />
                {jumpLabel}
              </Button>
            </div>
          ) : null}
        </MessageContent>
      </Message>
    </div>
  )
}

export { QuotedMessage }
