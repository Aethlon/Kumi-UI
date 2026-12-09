import * as React from "react"

import { cn } from "@kumi/utils"

const GLYPHS = "!<>-_\\/[]{}—=+*^?#"
const BASE_DURATION_MS = 600

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

function seededGlyph(index: number) {
  const value = Math.sin(index * 127.1 + 311.7) * 43758.5453123
  const fraction = value - Math.floor(value)
  return GLYPHS[Math.floor(fraction * GLYPHS.length)] ?? "!"
}

function initialScramble(target: string) {
  return target
    .split("")
    .map((char, index) => (/\s/.test(char) ? char : seededGlyph(index)))
    .join("")
}

function scrambleFrame(target: string, resolvedCount: number) {
  return target
    .split("")
    .map((char, index) => {
      if (index < resolvedCount || /\s/.test(char)) return char
      return GLYPHS[Math.floor(Math.random() * GLYPHS.length)] ?? char
    })
    .join("")
}

interface TextScrambleProps {
  text: string
  className?: string
  /** Reveal-speed multiplier: 1 ≈ 600ms, 2 ≈ 300ms. */
  speed?: number
  mono?: boolean
  replayOnHover?: boolean
  /** Continuously loop the scramble decode. */
  loop?: boolean
  /** Pause in milliseconds after decoding before restarting. Default: 2400. */
  loopDelayMs?: number
}

function TextScramble({
  text,
  className,
  speed = 1,
  mono = false,
  replayOnHover = false,
  loop = false,
  loopDelayMs = 2400,
}: TextScrambleProps) {
  const [display, setDisplay] = React.useState<string>(() =>
    prefersReducedMotion() ? text : initialScramble(text),
  )
  const [runId, setRunId] = React.useState(0)

  React.useEffect(() => {
    if (prefersReducedMotion() || !text) {
      setDisplay(text)
      return
    }
    const safeSpeed = speed > 0 && Number.isFinite(speed) ? speed : 1
    const duration = BASE_DURATION_MS / safeSpeed
    setDisplay(initialScramble(text))

    let frame = 0
    let loopTimer = 0
    let start: number | null = null
    const tick = (now: number) => {
      if (start === null) start = now
      const progress = Math.min((now - start) / duration, 1)
      if (progress >= 1) {
        setDisplay(text)
        if (loop) {
          loopTimer = window.setTimeout(() => {
            setRunId((current) => current + 1)
          }, loopDelayMs)
        }
        return
      }
      const resolvedCount = Math.floor(progress * text.length)
      setDisplay(scrambleFrame(text, resolvedCount))
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(loopTimer)
    }
  }, [text, speed, runId, loop, loopDelayMs])

  const handleMouseEnter = () => {
    if (!replayOnHover || prefersReducedMotion() || !text) return
    setDisplay(initialScramble(text))
    setRunId((current) => current + 1)
  }

  return (
    <span
      data-slot="text-scramble"
      aria-label={text || undefined}
      onMouseEnter={handleMouseEnter}
      className={cn("whitespace-pre-wrap", mono && "font-dotmatrix", className)}
    >
      <span aria-hidden>{display}</span>
    </span>
  )
}

export { TextScramble }
export type { TextScrambleProps }
