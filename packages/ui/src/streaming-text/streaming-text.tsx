import * as React from "react"
import { motion } from "motion/react"

import { easeSnappy } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

/* StreamingText - a sequential split reveal: characters (or whole words)
   land chunk by chunk and only the newest chunk carries a short opacity
   settle, so the eye tracks the growing edge. The unrevealed remainder
   renders invisibly in the same flow, reserving the full line box (wrapping
   included) from the first frame - content below never shifts.
   The text exists exactly once in the DOM; when the reveal completes it
   renders as a single plain text node again. */

type StreamingCursor = "bar" | "block" | "underline" | "none"
type StreamingReveal = "chars" | "words"

const CURSOR_SIZE: Record<Exclude<StreamingCursor, "none">, string> = {
  bar: "h-[1.05em] w-[2px]",
  block: "h-[1.05em] w-[0.5em] rounded-[2px]",
  underline: "h-[2px] w-[0.6em]",
}

const CURSOR_TONE: Record<Exclude<StreamingCursor, "none">, string> = {
  bar: "s02-breathe rounded-full bg-brand",
  block: "s02-caret-blink bg-brand/80",
  underline: "s02-breathe rounded-full bg-brand",
}

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function usePrefersReducedMotion() {
  const [reduced, setReduced] = React.useState<boolean>(prefersReducedMotion)
  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReduced(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReduced(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])
  return reduced
}

/* Words keep their trailing whitespace so joining the segments reproduces
   the source string exactly, newlines included. */
function splitSegments(text: string, reveal: StreamingReveal): string[] {
  if (reveal === "chars") return Array.from(text)
  const segments: string[] = []
  const pattern = /\S+\s*/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  while ((match = pattern.exec(text))) {
    if (match.index > lastIndex) segments.push(text.slice(lastIndex, match.index))
    segments.push(match[0])
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) segments.push(text.slice(lastIndex))
  return segments
}

interface StreamingTextProps {
  text: string
  /** Milliseconds between chunks. */
  speed?: number
  /** Segments (characters or words) revealed per tick. */
  chunk?: number
  /** Delay before the first segment, in milliseconds. */
  startDelay?: number
  /** @deprecated use `cursor` */
  showCursor?: boolean
  cursor?: StreamingCursor
  /** Reveal one character at a time or a whole word at a time. Default: "chars". */
  reveal?: StreamingReveal
  /** Continuously loop the stream animation. */
  loop?: boolean
  /** Pause in milliseconds after streaming finishes before restarting. */
  loopDelayMs?: number
  onComplete?: () => void
  className?: string
}

/**
 * Reveals `text` progressively. Re-runs whenever `text`/`speed`/`chunk`
 * change, so a demo can replay it by remounting (new keys) or by swapping
 * the text. Completion is reported once, from an effect - never from a
 * state updater, which React may run twice.
 */
function StreamingText({
  text,
  speed = 18,
  chunk = 2,
  startDelay = 0,
  showCursor = true,
  cursor = "bar",
  reveal = "chars",
  loop = false,
  loopDelayMs = 2200,
  onComplete,
  className,
}: StreamingTextProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [count, setCount] = React.useState(0)
  const [cycle, setCycle] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const completed = React.useRef(false)
  const completeCallback = React.useRef(onComplete)
  completeCallback.current = onComplete

  const segments = React.useMemo(() => splitSegments(text, reveal), [text, reveal])
  const total = segments.length
  const safeChunk = Math.max(1, Math.floor(chunk) || 1)

  React.useEffect(() => {
    completed.current = false
    if (reduceMotion) {
      setCount(total)
      return
    }
    setCount(0)
    let interval = 0
    const delay = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setCount((current) => Math.min(total, current + safeChunk))
      }, Math.max(8, speed))
    }, Math.max(0, startDelay))
    return () => {
      window.clearTimeout(delay)
      window.clearInterval(interval)
    }
  }, [text, total, speed, safeChunk, startDelay, reduceMotion, cycle, reveal])

  const done = reduceMotion || count >= total

  React.useEffect(() => {
    if (!done || completed.current) return
    completed.current = true
    completeCallback.current?.()
  }, [done])

  React.useEffect(() => {
    if (!done || !loop || reduceMotion || paused) return
    const timer = window.setTimeout(() => {
      setCycle((current) => current + 1)
    }, Math.max(0, loopDelayMs))
    return () => window.clearTimeout(timer)
  }, [done, loop, loopDelayMs, reduceMotion, paused])

  const activeCursor: StreamingCursor = showCursor === false ? "none" : cursor

  const segmentStart = Math.max(0, count - safeChunk)
  const prefix = done ? text : segments.slice(0, segmentStart).join("")
  const newest = done ? "" : segments.slice(segmentStart, count).join("")
  const remainder = done ? "" : segments.slice(count).join("")

  return (
    <span
      data-slot="streaming-text"
      data-complete={done || undefined}
      data-motion={reduceMotion ? "reduced" : "animated"}
      data-paused={paused || undefined}
      data-reveal={reveal}
      data-cursor={activeCursor}
      data-segments={total}
      aria-label={text || undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn("inline whitespace-pre-wrap [overflow-wrap:anywhere]", className)}
    >
      <span aria-hidden>
        {done ? (
          <>
            {text}
            {/* Reserve the caret's width so removing it never re-wraps the line. */}
            {!reduceMotion && activeCursor !== "none" ? (
              <span
                className={cn(
                  "invisible ml-0.5 inline-block translate-y-[0.15em] align-baseline select-none",
                  CURSOR_SIZE[activeCursor],
                )}
              />
            ) : null}
          </>
        ) : (
          <>
            {prefix}
            {newest ? (
              <motion.span
                key={`${cycle}-${count}`}
                data-newest-chunk
                initial={{ opacity: 0.3 }}
                animate={{ opacity: 1 }}
                transition={easeSnappy}
              >
                {newest}
              </motion.span>
            ) : null}
            {activeCursor !== "none" && !reduceMotion ? (
              <span
                data-slot="streaming-cursor"
                className={cn(
                  "ml-0.5 inline-block translate-y-[0.15em] align-baseline select-none",
                  CURSOR_SIZE[activeCursor],
                  CURSOR_TONE[activeCursor],
                )}
              />
            ) : null}
            <span className="invisible">{remainder}</span>
          </>
        )}
      </span>
    </span>
  )
}

export { StreamingText }
export type { StreamingCursor, StreamingReveal, StreamingTextProps }
