import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

type StreamingCursor = "bar" | "block" | "underline" | "none"

const CURSOR_CLASS: Record<Exclude<StreamingCursor, "none">, string> = {
  bar: "s02-breathe h-[1.05em] w-[2px] rounded-full bg-brand",
  block: "s02-caret-blink h-[1.05em] w-[0.5em] rounded-[2px] bg-brand/80",
  underline: "s02-breathe h-[2px] w-[0.6em] rounded-full bg-brand",
}

/**
 * Reveals `text` progressively. Re-runs whenever `text`/`speed`/`chunk`
 * change, so a demo can replay it by remounting (new keys) or by swapping
 * the text. Completion is reported once, from an effect — never from a
 * state updater, which React may run twice.
 */
function StreamingText({
  text,
  speed = 18,
  chunk = 2,
  startDelay = 0,
  showCursor = true,
  cursor = "bar",
  loop = false,
  loopDelayMs = 2200,
  onComplete,
  className,
}: {
  text: string
  /** Milliseconds between chunks. */
  speed?: number
  /** Characters revealed per tick. */
  chunk?: number
  /** Delay before the first character, in milliseconds. */
  startDelay?: number
  /** @deprecated use `cursor` */
  showCursor?: boolean
  cursor?: StreamingCursor
  /** Continuously loop the stream animation. */
  loop?: boolean
  /** Pause in milliseconds after streaming finishes before restarting. */
  loopDelayMs?: number
  onComplete?: () => void
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [count, setCount] = React.useState(0)
  const [cycle, setCycle] = React.useState(0)
  const completed = React.useRef(false)
  const completeCallback = React.useRef(onComplete)
  completeCallback.current = onComplete

  React.useEffect(() => {
    completed.current = false
    if (reduceMotion) {
      setCount(text.length)
      return
    }
    setCount(0)
    let interval = 0
    const delay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((current) => Math.min(text.length, current + chunk))
      }, Math.max(8, speed))
    }, Math.max(0, startDelay))
    return () => {
      window.clearTimeout(delay)
      window.clearInterval(interval)
    }
  }, [text, speed, chunk, startDelay, reduceMotion, cycle])

  const done = count >= text.length

  React.useEffect(() => {
    if (!done || completed.current) return
    completed.current = true
    completeCallback.current?.()
  }, [done])

  React.useEffect(() => {
    if (!done || !loop || reduceMotion) return
    const timer = window.setTimeout(() => {
      setCycle((current) => current + 1)
    }, loopDelayMs)
    return () => window.clearTimeout(timer)
  }, [done, loop, loopDelayMs, reduceMotion])

  const activeCursor: StreamingCursor =
    showCursor === false ? "none" : cursor

  return (
    <span
      data-slot="streaming-text"
      data-complete={done || undefined}
      role="status"
      aria-live="polite"
      className={cn("whitespace-pre-wrap", className)}
    >
      <span aria-hidden>
        {text.slice(0, count)}
        {activeCursor !== "none" && !done ? (
          <span
            data-slot="streaming-cursor"
            className={cn(
              "ml-0.5 inline-block translate-y-[0.15em] align-baseline select-none",
              CURSOR_CLASS[activeCursor]
            )}
          />
        ) : null}
      </span>
      <span className="sr-only">{text}</span>
    </span>
  )
}

export { StreamingText }
export type { StreamingCursor }
