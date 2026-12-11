import { ArrowBendUpLeftIcon as ArrowBendUpLeft } from "@kumi/icons"

import { useLongPress } from "@kumi/hooks"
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
  // Long-press shortcut: holding the quote block jumps to the original,
  // exactly like the visible Jump button below (the keyboard path — the
  // button is focusable and activates with Enter/Space; Shift+F10 on the
  // quote is wired too). Escape or a >8px drift cancels the hold.
  const { pressing, threshold, handlers } = useLongPress({
    onLongPress: onJump,
    disabled: !onJump,
  })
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
                  <span
                    data-slot="quoted-message-quote"
                    data-pressing={onJump && pressing ? true : undefined}
                    {...(onJump ? handlers : {})}
                    className={cn(
                      "relative flex min-w-0 flex-col gap-0.5 overflow-hidden rounded-r-lg border-l-2 border-brand/60 bg-muted/60 px-2.5 py-1.5 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                      onJump && "cursor-pointer hover:bg-muted/80 focus-within:bg-muted/80",
                      pressing && "bg-muted/80"
                    )}
                  >
                    {quotedAuthor || quotedTime ? (
                      <span className="flex min-w-0 items-center gap-1.5 text-xs font-normal text-muted-foreground">
                        {quotedAuthor ? <span className="truncate text-foreground/80">{quotedAuthor}</span> : null}
                        {quotedTime ? <span className="shrink-0 font-dotmatrix text-[0.7rem]">{quotedTime}</span> : null}
                      </span>
                    ) : null}
                    <span className="line-clamp-2 min-w-0 wrap-break-word text-muted-foreground">{quotedText}</span>
                    {onJump ? (
                      <span
                        aria-hidden
                        data-slot="quoted-message-hold-progress"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left bg-brand/70"
                        style={{
                          transform: `scaleX(${pressing ? 1 : 0})`,
                          transition: pressing
                            ? `transform ${threshold}ms linear`
                            : "transform 120ms var(--ease-snappy)",
                        }}
                      />
                    ) : null}
                  </span>
                ) : null}
                <span className="min-w-0 wrap-break-word">{children ?? message}</span>
              </span>
            </BubbleContent>
          </Bubble>
          {onJump ? (
            <div className="flex px-1 group-data-[align=end]/message:justify-end">
              <Button type="button" variant="ghost" size="xs" onClick={onJump} className="min-h-11 border-border/35 text-muted-foreground transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground active:scale-[0.98] sm:min-h-6">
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
