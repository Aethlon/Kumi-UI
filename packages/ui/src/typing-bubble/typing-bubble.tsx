import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { easeSmooth } from "../motion"
import {
  typingBubbleSurfaceVariants,
  typingBubbleVariants,
  type TypingBubbleVariantProps,
} from "./typing-bubble.variants"
import type { TypingBubbleProps } from "./typing-bubble.types"

/* Blur Text settle: a changed label clears from a short blur/offset on an
   eased tween. The visible text is aria-hidden; the live region announces the
   final label once from an sr-only span. Reduced motion renders plain text. */
function SettleLabel({
  text,
  enabled,
  className,
}: {
  text: string
  enabled: boolean
  className?: string
}) {
  if (!enabled) {
    return (
      <span
        data-slot="typing-bubble-label"
        data-motion="static"
        aria-hidden
        className={className}
      >
        {text}
      </span>
    )
  }
  return (
    <motion.span
      key={text}
      data-slot="typing-bubble-label"
      data-motion="settle"
      aria-hidden
      className={className}
      initial={{ opacity: 0, y: 4, filter: "blur(4px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={easeSmooth}
    >
      {text}
    </motion.span>
  )
}

function TypingBubble({
  className,
  variant,
  size,
  sender,
  time,
  avatarLabel,
  align = "start",
  label = "Typing",
  showLabel,
  paused = false,
  children,
  ...props
}: TypingBubbleProps & TypingBubbleVariantProps) {
  const reduceMotion = useReducedMotion() ?? false
  const visibleLabel = showLabel ?? !sender
  const statusText = children ? undefined : label
  const animated = !reduceMotion && !paused
  return (
    <div
      data-slot="typing-bubble"
      data-motion={paused ? "paused" : reduceMotion ? "static" : "animated"}
      data-paused={paused || undefined}
      className={cn(typingBubbleVariants({ variant, size }), className)}
      {...props}
    >
      <Message align={align}>
        {avatarLabel || sender ? (
          <MessageAvatar label={sender}>{avatarLabel ?? sender?.slice(0, 2).toUpperCase()}</MessageAvatar>
        ) : null}
        <MessageContent>
          {sender || time ? (
            <MessageHeader>
              {sender ? <span className="text-foreground/80">{sender}</span> : null}
              {sender && time ? <span aria-hidden>·</span> : null}
              {time ? <span className="font-dotmatrix">{time}</span> : null}
            </MessageHeader>
          ) : null}
          <Bubble variant="secondary" align={align}>
            <BubbleContent className={typingBubbleSurfaceVariants()}>
              <span
                role="status"
                aria-live="polite"
                aria-label={statusText}
                className="inline-flex min-w-0 items-center gap-2.5"
              >
                {children ?? (
                  <>
                    <span
                      aria-hidden
                      data-slot="typing-bubble-dots"
                      data-motion={animated ? "wave" : "static"}
                      className="inline-flex h-4 shrink-0 items-center gap-1.5"
                    >
                      {[0, 1, 2].map((index) => (
                        <motion.span
                          key={index}
                          data-typing-dot
                          className={cn(
                            "shrink-0 rounded-full bg-foreground",
                            size === "sm" ? "size-[5px]" : "size-1.5",
                          )}
                          initial={false}
                          animate={
                            animated
                              ? { y: [0, -3, 0], scale: [0.85, 1, 0.85], opacity: [0.45, 1, 0.45] }
                              : { y: 0, scale: 1, opacity: 0.8 }
                          }
                          transition={
                            animated
                              ? {
                                  ...easeSmooth,
                                  duration: 1.05,
                                  repeat: Number.POSITIVE_INFINITY,
                                  repeatDelay: 0.2,
                                  delay: index * 0.13,
                                }
                              : { duration: 0 }
                          }
                        />
                      ))}
                    </span>
                    <span className="sr-only">{statusText}</span>
                    {visibleLabel ? (
                      <SettleLabel
                        text={statusText ?? ""}
                        enabled={!reduceMotion}
                        className="min-w-0 truncate text-foreground/80"
                      />
                    ) : null}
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

export { TypingBubble }
