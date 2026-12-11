import * as React from "react"
import { motion, useReducedMotion } from "motion/react"
import { BrainIcon as Brain } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Bubble, BubbleContent } from "../bubble/bubble"
import { Message, MessageAvatar, MessageContent, MessageHeader } from "../message/message"
import { easeSmooth } from "../motion"
import { thinkingBubbleVariants, type ThinkingBubbleVariantProps } from "./thinking-bubble.variants"
import type { ThinkingBubbleProps } from "./thinking-bubble.types"

/* Decrypted text, made deterministic: unresolved glyphs come from a seeded
   hash of (character, frame, run), never Math.random, so the same label always
   settles through the same frames. The final label is also rendered invisibly
   in the same grid cell, reserving the exact width, and sr-only for the live
   region - the visible glyphs are aria-hidden decoration. */
const GLYPHS = "!<>-_\\/[]{}=+*^?#"
const SETTLE_MS = 520
const FRAME_MS = 55

function easeOutCubic(t: number) {
  return 1 - Math.pow(1 - t, 3)
}

function seededGlyph(index: number, frame: number, run: number) {
  const value =
    Math.sin((index + 1) * 127.1 + (frame + 1) * 311.7 + (run + 1) * 74.7) * 43758.5453123
  const fraction = value - Math.floor(value)
  return GLYPHS[Math.floor(fraction * GLYPHS.length)] ?? "!"
}

function scrambleFrame(target: string, progress: number, frame: number, run: number) {
  const chars = Array.from(target)
  const resolved = Math.floor(progress * chars.length)
  return chars
    .map((char, index) => {
      if (index < resolved || /\s/.test(char)) return char
      return seededGlyph(index, frame, run)
    })
    .join("")
}

function useDecryptedSettle(text: string, enabled: boolean) {
  const [display, setDisplay] = React.useState(text)
  const [run, setRun] = React.useState(0)
  const previous = React.useRef(text)

  React.useEffect(() => {
    if (previous.current === text) return
    previous.current = text
    setRun((current) => current + 1)
  }, [text])

  React.useEffect(() => {
    if (!enabled) {
      setDisplay(text)
      return
    }
    let raf = 0
    let start: number | null = null
    let lastFrame = -1
    const tick = (now: number) => {
      if (start === null) start = now
      const elapsed = now - start
      const progress = Math.min(elapsed / SETTLE_MS, 1)
      if (progress >= 1) {
        setDisplay(text)
        return
      }
      const frame = Math.floor(elapsed / FRAME_MS)
      if (frame !== lastFrame) {
        lastFrame = frame
        setDisplay(scrambleFrame(text, easeOutCubic(progress), frame, run))
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [text, enabled, run])

  return display
}

function ThinkingBubble({
  className,
  variant,
  size,
  sender,
  time,
  avatarLabel,
  align = "start",
  label = "Thinking",
  showLabel,
  elapsedLabel,
  paused = false,
  children,
  ...props
}: ThinkingBubbleProps & ThinkingBubbleVariantProps) {
  const reduceMotion = useReducedMotion() ?? false
  const visibleLabel = showLabel ?? !sender
  const statusText = children ? undefined : label
  const animated = !reduceMotion && !paused
  const displayLabel = useDecryptedSettle(label, !reduceMotion && !children)

  return (
    <div
      data-slot="thinking-bubble"
      data-motion={paused ? "paused" : reduceMotion ? "static" : "animated"}
      data-paused={paused || undefined}
      className={cn(thinkingBubbleVariants({ variant, size }), className)}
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
            <BubbleContent>
              <span role="status" aria-live="polite" className="inline-flex min-w-0 items-center gap-2">
                <Brain
                  size={16}
                  weight="light"
                  aria-hidden
                  className={cn("shrink-0 text-brand", animated && "s02-breathe")}
                />
                {children ?? (
                  <>
                    <span
                      aria-hidden
                      data-slot="thinking-bubble-dots"
                      data-motion={animated ? "wave" : "static"}
                      className="inline-flex shrink-0 items-center gap-1"
                    >
                      {[0, 1, 2].map((index) => (
                        <motion.span
                          key={index}
                          data-typing-dot
                          className="size-1.5 rounded-full bg-muted-foreground"
                          initial={false}
                          animate={
                            animated
                              ? { y: [0, -3, 0], scale: [0.8, 1, 0.8], opacity: [0.35, 1, 0.35] }
                              : { y: 0, scale: 1, opacity: 0.65 }
                          }
                          transition={
                            animated
                              ? {
                                  ...easeSmooth,
                                  duration: 1.15,
                                  repeat: Number.POSITIVE_INFINITY,
                                  repeatDelay: 0.25,
                                  delay: index * 0.14,
                                }
                              : { duration: 0 }
                          }
                        />
                      ))}
                    </span>
                    <span className="sr-only">{statusText}</span>
                    {visibleLabel ? (
                      <span
                        aria-hidden
                        data-slot="thinking-bubble-label"
                        data-motion={reduceMotion ? "static" : "decrypt"}
                        className="inline-grid min-w-0 max-w-full grid-cols-1 overflow-hidden text-muted-foreground"
                      >
                        <span className="invisible col-start-1 row-start-1 truncate whitespace-nowrap">
                          {label}
                        </span>
                        <span className="col-start-1 row-start-1 truncate whitespace-nowrap">
                          {displayLabel}
                        </span>
                      </span>
                    ) : null}
                    {elapsedLabel ? (
                      <span
                        aria-hidden
                        className="font-dotmatrix shrink-0 text-[0.7rem] text-muted-foreground tabular-nums"
                      >
                        {elapsedLabel}
                      </span>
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

export { ThinkingBubble }
