import * as React from "react"
import { motion } from "motion/react"

import { easeExit, easeSmooth } from "@kumi/ui/motion"
import { cn } from "@kumi/utils"

/* BlurText - React Bits Split Text x Blur Text, adapted to Kumi tokens:
   every unit (word or character) sits in its own overflow-hidden mask and
   rises (translateY) while its blur clears, staggered left to right on an
   eased tween. The mask reserves the final layout from the first frame, so
   nothing below the heading ever shifts. Long strings compress the stagger
   (and drop the blur past the unit limit) instead of trailing off. */

type BlurTextSplit = "words" | "chars"

const DEFAULT_STAGGER_SECONDS = 0.06
const MAX_TOTAL_STAGGER_SECONDS = 0.72
const WORD_BLUR_LIMIT = 32
const CHAR_BLUR_LIMIT = 64
const ENTER_SECONDS = 0.55
const EXIT_SECONDS = 0.32
const MASK_BLEED = "0.12em"

interface BlurTextProps {
  text: string
  className?: string
  /** Base delay in seconds before the first unit starts. */
  delay?: number
  /** Seconds between units; compressed automatically for long text. */
  stagger?: number
  /** Reveal granularity. Default: "words". */
  split?: BlurTextSplit
  /** Continuously loop the blur reveal. */
  loop?: boolean
  /** Pause in milliseconds after finishing before restarting the loop. Default: 2200. */
  loopDelayMs?: number
}

interface BlurTextUnit {
  key: string
  content: string
  /** Stagger position; -1 marks whitespace, which never animates. */
  index: number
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

function buildUnits(text: string, split: BlurTextSplit): BlurTextUnit[] {
  const units: BlurTextUnit[] = []
  if (split === "chars") {
    let index = 0
    Array.from(text).forEach((char, charIndex) => {
      if (/\s/.test(char)) {
        units.push({ key: `space-${charIndex}`, content: char, index: -1 })
        return
      }
      units.push({ key: `char-${charIndex}`, content: char, index })
      index += 1
    })
    return units
  }
  const words = text.trim().split(/\s+/).filter(Boolean)
  words.forEach((word, wordIndex) => {
    units.push({ key: `word-${wordIndex}`, content: word, index: wordIndex })
    if (wordIndex < words.length - 1) {
      units.push({ key: `space-${wordIndex}`, content: " ", index: -1 })
    }
  })
  return units
}

function BlurText({
  text,
  className,
  delay = 0,
  stagger,
  split = "words",
  loop = false,
  loopDelayMs = 2200,
}: BlurTextProps) {
  const reduceMotion = usePrefersReducedMotion()
  const [cycle, setCycle] = React.useState(0)
  const [phase, setPhase] = React.useState<"enter" | "exit">("enter")
  const [paused, setPaused] = React.useState(false)
  const units = React.useMemo(() => buildUnits(text, split), [text, split])
  const unitCount = React.useMemo(
    () => units.reduce((total, unit) => total + (unit.index >= 0 ? 1 : 0), 0),
    [units],
  )
  const staggerStep =
    unitCount > 1
      ? Math.min(
          stagger ?? DEFAULT_STAGGER_SECONDS,
          MAX_TOTAL_STAGGER_SECONDS / (unitCount - 1),
        )
      : 0
  const blurPx =
    unitCount <= (split === "chars" ? CHAR_BLUR_LIMIT : WORD_BLUR_LIMIT) ? 6 : 0

  React.useEffect(() => {
    if (!loop || reduceMotion || paused || unitCount === 0) return
    if (phase === "enter") {
      const totalMs =
        Math.round((delay + unitCount * staggerStep + ENTER_SECONDS) * 1000) +
        Math.max(0, loopDelayMs)
      const timer = window.setTimeout(() => setPhase("exit"), totalMs)
      return () => window.clearTimeout(timer)
    }
    const timer = window.setTimeout(() => {
      setPhase("enter")
      setCycle((current) => current + 1)
    }, EXIT_SECONDS * 1000)
    return () => window.clearTimeout(timer)
  }, [loop, reduceMotion, paused, phase, cycle, unitCount, staggerStep, delay, loopDelayMs])

  const pauseHandlers = {
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: () => setPaused(false),
  }

  return (
    <span
      data-slot="blur-text"
      data-motion={reduceMotion ? "reduced" : "animated"}
      data-split={split}
      data-units={unitCount}
      data-stagger={Math.round(staggerStep * 1000)}
      data-phase={phase}
      data-paused={paused || undefined}
      aria-label={text || undefined}
      className={cn("inline [overflow-wrap:anywhere]", className)}
      {...pauseHandlers}
    >
      {units.map((unit) => {
        if (unit.index < 0) {
          return (
            <React.Fragment key={`${cycle}-${unit.key}`}>{unit.content}</React.Fragment>
          )
        }
        const enterDelay = delay + unit.index * staggerStep
        const exitDelay = (unitCount - 1 - unit.index) * staggerStep * 0.5
        return (
          <span
            key={`${cycle}-${unit.key}`}
            aria-hidden
            data-unit-mask
            data-unit-index={unit.index}
            className="inline-block max-w-full overflow-hidden align-bottom"
            style={{ paddingBlock: MASK_BLEED, marginBlock: `-${MASK_BLEED}` }}
          >
            {reduceMotion ? (
              <span className="inline-block [overflow-wrap:anywhere]">{unit.content}</span>
            ) : (
              <motion.span
                data-unit
                className="inline-block will-change-[filter,transform] [overflow-wrap:anywhere]"
                initial={{ opacity: 0, filter: `blur(${blurPx}px)`, y: "115%" }}
                {...(loop
                  ? {
                      animate:
                        phase === "exit"
                          ? { opacity: 0, filter: `blur(${blurPx}px)`, y: "55%" }
                          : { opacity: 1, filter: "blur(0px)", y: "0%" },
                      transition:
                        phase === "exit"
                          ? { ...easeExit, delay: exitDelay }
                          : { ...easeSmooth, delay: enterDelay },
                    }
                  : {
                      whileInView: { opacity: 1, filter: "blur(0px)", y: "0%" },
                      viewport: { once: true },
                      transition: { ...easeSmooth, delay: enterDelay },
                    })}
              >
                {unit.content}
              </motion.span>
            )}
          </span>
        )
      })}
    </span>
  )
}

export { BlurText }
export type { BlurTextProps, BlurTextSplit }
