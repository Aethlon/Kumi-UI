import * as React from "react"
import { CaretDown, CaretUp, ClockCounterClockwise } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Button } from "../button/button"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { editedMessageVariants, type EditedMessageVariantProps } from "./edited-message.variants"
import type { EditedMessageProps } from "./edited-message.types"

function EditedMessage({
  className, variant, size, message, history = [], showHistory, defaultShowHistory = false,
  onShowHistoryChange, editedLabel = "(edited)", sender, time, avatarLabel, align = "start", children, ...props
}: EditedMessageProps & EditedMessageVariantProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultShowHistory)
  const open = showHistory ?? uncontrolled
  function toggle() {
    const next = !open
    if (showHistory === undefined) setUncontrolled(next)
    onShowHistoryChange?.(next)
  }
  const body = children ?? message
  return (
    <div data-slot="edited-message" className={cn(editedMessageVariants({ variant, size }), className)} {...props}>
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
              <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-0.5">
                <span className="min-w-0 wrap-break-word">{body}</span>
                <span data-slot="edited-message-label" className="font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground">{editedLabel}</span>
              </span>
            </BubbleContent>
          </Bubble>
          {history.length > 0 ? (
            <div className="flex flex-col gap-1.5 px-1 group-data-[align=end]/message:items-end">
              <Button type="button" variant="ghost" size="xs" aria-expanded={open} onClick={toggle}
                className="border-border/35 text-muted-foreground hover:bg-accent hover:text-foreground">
                {open ? <CaretUp size={14} weight="light" data-icon="inline-start" aria-hidden /> : <CaretDown size={14} weight="light" data-icon="inline-start" aria-hidden />}
                {open ? "Hide history" : `View history (${history.length})`}
              </Button>
              {open ? (
                <ul data-slot="edited-message-history" className="flex w-full min-w-0 flex-col gap-1 rounded-lg border border-border/35 bg-muted/50 px-2.5 py-2">
                  {history.map((item, i) => (
                    <li key={item.id ?? `${i}`} className="flex min-w-0 items-start gap-2 text-xs font-normal text-muted-foreground">
                      <ClockCounterClockwise size={14} weight="light" className="mt-0.5 shrink-0" aria-hidden />
                      <span className="min-w-0 flex-1 wrap-break-word">{item.text}</span>
                      {item.time ? <span className="shrink-0 font-dotmatrix text-[0.7rem]">{item.time}</span> : null}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </MessageContent>
      </Message>
    </div>
  )
}

export { EditedMessage }
