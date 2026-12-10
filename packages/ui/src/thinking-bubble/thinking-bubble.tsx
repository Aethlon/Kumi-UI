import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { Brain } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { easeSmooth } from "../motion"
import { thinkingBubbleVariants, type ThinkingBubbleVariantProps } from "./thinking-bubble.variants"
import type { ThinkingBubbleProps } from "./thinking-bubble.types"

function ThinkingBubble({
  className, variant, size, sender, time, avatarLabel, align = "start", label = "Thinking",
  showLabel, elapsedLabel, children, ...props
}: ThinkingBubbleProps & ThinkingBubbleVariantProps) {
  const reduceMotion = useReducedMotion()
  const visibleLabel = showLabel ?? !sender
  const statusText = children ? undefined : label
  return (
    <div data-slot="thinking-bubble" className={cn(thinkingBubbleVariants({ variant, size }), className)} {...props}>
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
              <span role="status" aria-live="polite" className="inline-flex min-w-0 items-center gap-2">
                <Brain size={16} weight="light" className="shrink-0 text-brand" aria-hidden />
                {children ?? (
                  <>
                    <span aria-hidden className="inline-flex shrink-0 items-center gap-1">
                      {[0, 1, 2].map((index) => (
                        <motion.span key={index} data-typing-dot
                          className="size-1.5 rounded-full bg-muted-foreground"
                          initial={false}
                          animate={reduceMotion ? { opacity: 0.65 } : { y: [0, -3, 0], opacity: [0.4, 1, 0.4] }}
                          transition={reduceMotion ? { duration: 0 } : { ...easeSmooth, duration: 1.15, repeat: Number.POSITIVE_INFINITY, repeatDelay: 0.2, delay: index * 0.14 }}
                        />
                      ))}
                    </span>
                    {visibleLabel ? <span className="min-w-0 truncate text-muted-foreground">{statusText}</span> : <span className="sr-only">{statusText}</span>}{elapsedLabel ? <span className="shrink-0 font-dotmatrix text-[0.7rem] text-muted-foreground">{elapsedLabel}</span> : null}
                  </>
                )}
              </span>
            </BubbleContent>
          </Bubble>
        </MessageContent>
      </Message>
    </div>
  )
}

export { ThinkingBubble }
