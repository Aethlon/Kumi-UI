import * as React from "react"

import { cn } from "@kumi/utils"

/* TextScramble - React Bits Decrypted Text, made deterministic:
   unresolved glyphs come from a seeded hash of (character, frame, run),
   never Math.random, so the same run always settles through the same
   frames. Resolution follows revealDirection (start, end or centre) on an
   easeInOutCubic curve, each character eases from a muted to a full tone as
   it resolves, and the final text sits invisibly in the same grid cell
   underneath, reserving the exact width/height/wrapping so glyph swaps
   never reflow the line. */

type ScrambleDirection = "start" | "end" | "center"

const DEFAULT_GLYPHS = "!<>-_\\/[]{}=+*^?#"
const BASE_DURATION_MS = 600
const FRAME_MS = 50

interface ScrambleFrame {
  display: string
  resolved: number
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

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

function seededGlyph(index: number, frame: number, run: number, glyphs: string) {
  const value =
    Math.sin((index + 1) * 127.1 + (frame + 1) * 311.7 + (run + 1) * 74.7) * 43758.5453123
  const fraction = value - Math.floor(value)
  return glyphs[Math.floor(fraction * glyphs.length)] ?? glyphs[0] ?? "!"
}

/* Position in the reveal order for a character at `index`. Ties (the two
   sides of a centre reveal) resolve together, which keeps the growth
   symmetric without a second sort. */
function revealRank(index: number, length: number, direction: ScrambleDirection) {
  if (direction === "end") return length - 1 - index
  if (direction === "center") {
    const center = (length - 1) / 2
    return Math.round(Math.abs(index - center))
  }
  return index
}

function scrambleFrame(
  target: string,
  easedProgress: number,
  frame: number,
  run: number,
  glyphs: string,
  direction: ScrambleDirection,
): ScrambleFrame {
  const chars = Array.from(target)
  const resolved = Math.floor(easedProgress * chars.length)
  const display = chars
    .map((char, index) => {
      if (/\s/.test(char)) return char
      if (revealRank(index, chars.length, direction) < resolved) return char
      return seededGlyph(index, frame, run, glyphs)
    })
    .join("")
  return { display, resolved }
}

interface TextScrambleProps {
  text: string
  className?: string
  /** Reveal-speed multiplier: 1 is about 600ms, 2 about 300ms. */
  speed?: number
  mono?: boolean
  replayOnHover?: boolean
  /** Continuously loop the scramble decode. */
  loop?: boolean
  /** Pause in milliseconds after decoding before restarting. Default: 2400. */
  loopDelayMs?: number
  /** Custom glyph alphabet for unresolved characters. */
  characters?: string
  /** Where resolved characters appear first. Default: "start". */
  revealDirection?: ScrambleDirection
}

function TextScramble({
  text,
  className,
  speed = 1,
  mono = false,
  replayOnHover = false,
  loop = false,
  loopDelayMs = 2400,
  characters,
  revealDirection = "start",
}: TextScrambleProps) {
  const reduceMotion = usePrefersReducedMotion()
  const glyphs = characters && characters.length > 0 ? characters : DEFAULT_GLYPHS
  const textChars = React.useMemo(() => Array.from(text), [text])
  const [frame, setFrame] = React.useState<ScrambleFrame>(() =>
    prefersReducedMotion()
      ? { display: text, resolved: textChars.length }
      : scrambleFrame(text, 0, 0, 0, glyphs, revealDirection),
  )
  const [runId, setRunId] = React.useState(0)
  const [paused, setPaused] = React.useState(false)
  const pausedRef = React.useRef(false)
  const completedRef = React.useRef(false)

  const setPausedBoth = React.useCallback((next: boolean) => {
    pausedRef.current = next
    setPaused(next)
  }, [])

  React.useEffect(() => {
    completedRef.current = false
    if (reduceMotion || !text) {
      setFrame({ display: text, resolved: Array.from(text).length })
      return
    }
    const safeSpeed = speed > 0 && Number.isFinite(speed) ? speed : 1
    const duration = BASE_DURATION_MS / safeSpeed
    setFrame(scrambleFrame(text, 0, 0, runId, glyphs, revealDirection))

    let frameId = 0
    let loopTimer = 0
    let start: number | null = null
    let lastFrameBucket = -1
    const tick = (now: number) => {
      if (start === null) start = now
      const elapsed = now - start
      const progress = Math.min(elapsed / duration, 1)
      if (progress >= 1) {
        setFrame({ display: text, resolved: Array.from(text).length })
        completedRef.current = true
        if (loop && !pausedRef.current) {
          loopTimer = window.setTimeout(() => {
            setRunId((current) => current + 1)
          }, Math.max(0, loopDelayMs))
        }
        return
      }
      const bucket = Math.floor(elapsed / FRAME_MS)
      if (bucket !== lastFrameBucket) {
        lastFrameBucket = bucket
        setFrame(
          scrambleFrame(
            text,
            easeInOutCubic(progress),
            bucket,
            runId,
            glyphs,
            revealDirection,
          ),
        )
      }
      frameId = requestAnimationFrame(tick)
    }
    frameId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frameId)
      window.clearTimeout(loopTimer)
    }
  }, [text, speed, runId, loop, loopDelayMs, reduceMotion, glyphs, revealDirection])

  /* Leaving hover/focus after a decode that finished while paused resumes
     the loop from the settled text. */
  React.useEffect(() => {
    if (paused || !loop || reduceMotion || !completedRef.current || !text) return
    const timer = window.setTimeout(() => {
      setRunId((current) => current + 1)
    }, Math.max(0, loopDelayMs))
    return () => window.clearTimeout(timer)
  }, [paused, loop, loopDelayMs, reduceMotion, text])

  const handleMouseEnter = () => {
    setPausedBoth(true)
    if (!replayOnHover || reduceMotion || !text) return
    completedRef.current = false
    setRunId((current) => current + 1)
  }

  const complete = text.length > 0 && frame.display === text

  return (
    <span
      data-slot="text-scramble"
      data-motion={reduceMotion ? "reduced" : "animated"}
      data-reveal={revealDirection}
      data-complete={complete || undefined}
      data-paused={paused || undefined}
      aria-label={text || undefined}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={() => setPausedBoth(false)}
      onFocus={() => setPausedBoth(true)}
      onBlur={() => setPausedBoth(false)}
      className={cn(
        "inline-grid whitespace-pre-wrap [overflow-wrap:anywhere]",
        mono && "font-dotmatrix tabular-nums",
        className,
      )}
    >
      <span aria-hidden className="invisible [grid-area:1/1] select-none">
        {text}
      </span>
      <span aria-hidden data-scramble-display className="[grid-area:1/1] select-none">
        {Array.from(frame.display).map((char, index) => {
          const resolved =
            /\s/.test(textChars[index] ?? "") ||
            revealRank(index, textChars.length, revealDirection) < frame.resolved
          return (
            <span
              key={index}
              data-resolved={resolved || undefined}
              className={cn(
                "transition-opacity duration-200 ease-[var(--ease-snappy)]",
                resolved ? "opacity-100" : "opacity-60",
              )}
            >
              {char}
            </span>
          )
        })}
      </span>
    </span>
  )
}

export { TextScramble }
export type { TextScrambleProps, ScrambleDirection }
