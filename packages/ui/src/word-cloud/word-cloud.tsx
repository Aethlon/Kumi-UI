import * as React from "react"
import { motion, useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { easeSmooth } from "../motion"
import {
  wordCloudVariants,
  type WordCloudVariantProps,
} from "./word-cloud.variants"

export interface WordCloudWord {
  id?: string
  text: string
  weight: number
  hint?: string
}

export interface WordCloudProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "onSelect"
> {
  words: WordCloudWord[]
  selectedId?: string
  defaultSelectedId?: string
  onWordSelect?: (word: WordCloudWord) => void
  /** Smallest word size in rem. */
  minSizeRem?: number
  /** Largest word size in rem. */
  maxSizeRem?: number
  /** Hide the selected-word readout line under the cloud. */
  hideReadout?: boolean
  "aria-label"?: string
}

/* Split Text entrance: words settle from a short blur/offset one after the
   other, ordered by weight (heaviest first) and capped so large clouds never
   drag. Transform/opacity/filter only - the flex layout is reserved from the
   first frame. */
const ENTER_STAGGER_SECONDS = 0.03
const ENTER_STAGGER_CAP_SECONDS = 0.24
const SHEEN_SECONDS = 1.1

/* Count Up for the readout weight: a 320ms eased tween between the previous
   and the next value. Under reduced motion it snaps to the new value. */
function useCountUp(value: number, enabled: boolean, durationMs = 320): number {
  const [display, setDisplay] = React.useState(value)
  const latest = React.useRef(value)

  React.useEffect(() => {
    if (!enabled) {
      latest.current = value
      setDisplay(value)
      return
    }
    const from = latest.current
    if (from === value) {
      setDisplay(value)
      return
    }
    let raf = 0
    let start: number | null = null
    const tick = (now: number) => {
      if (start === null) start = now
      const progress = Math.min((now - start) / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = Math.round(from + (value - from) * eased)
      latest.current = next
      setDisplay(next)
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [value, enabled, durationMs])

  return display
}

function WordCloud({
  words,
  selectedId: selectedIdProp,
  defaultSelectedId,
  onWordSelect,
  minSizeRem = 0.75,
  maxSizeRem = 2,
  hideReadout = false,
  variant,
  size = "md",
  className,
  "aria-label": ariaLabel,
  ...props
}: WordCloudProps & WordCloudVariantProps) {
  const reduceMotion = useReducedMotion() ?? false
  const [internalId, setInternalId] = React.useState(defaultSelectedId ?? "")
  const wordId = (word: WordCloudWord) => word.id ?? word.text
  const selectedId = selectedIdProp ?? internalId
  const selected = words.find((word) => wordId(word) === selectedId) ?? null
  const displayWeight = useCountUp(selected?.weight ?? 0, !reduceMotion)

  /* Replay the entrance only when the word set itself changes - not when a
     parent re-renders with an equal array or the selection moves. */
  const signature = words.map((word) => `${wordId(word)}:${word.weight}`).join("|")
  const [run, setRun] = React.useState(0)
  const previousSignature = React.useRef(signature)
  React.useEffect(() => {
    if (previousSignature.current === signature) return
    previousSignature.current = signature
    setRun((value) => value + 1)
  }, [signature])

  const rankById = new Map(
    [...words]
      .sort((a, b) => b.weight - a.weight)
      .map((word, rank) => [wordId(word), rank]),
  )

  if (!words || words.length === 0) {
    return (
      <div
        data-slot="word-cloud"
        className={cn(
          wordCloudVariants({ variant, size }),
          "rounded-lg border border-border/35 bg-muted/40 px-4 py-6 text-center font-normal text-muted-foreground",
          className,
        )}
        {...props}
      >
        No words to display.
      </div>
    )
  }

  const weights = words.map((word) => word.weight)
  const min = Math.min(...weights)
  const max = Math.max(...weights)
  const range = max - min || 1
  const scale =
    size === "sm" ? 0.8 : size === "lg" ? 1.25 : 1

  const select = (word: WordCloudWord) => {
    if (selectedIdProp === undefined) setInternalId(wordId(word))
    onWordSelect?.(word)
  }

  const top = [...words].sort((a, b) => b.weight - a.weight)[0]

  return (
    <div
      data-slot="word-cloud"
      data-motion={reduceMotion ? "static" : "stagger"}
      className={cn(wordCloudVariants({ variant, size }), className)}
      {...props}
    >
      <div
        role="group"
        aria-label={
          ariaLabel ??
          `Word cloud, ${words.length} words. Most frequent: ${top?.text ?? ""} (${top?.weight ?? 0})`
        }
        className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-2 rounded-lg border border-border/35 bg-card/60 px-4 py-5"
      >
        {words.map((word, index) => {
          const ratio = (word.weight - min) / range
          const fontSize = `${((minSizeRem + ratio * (maxSizeRem - minSizeRem)) * scale).toFixed(3)}rem`
          const isSelected = wordId(word) === selectedId
          const isTop = top !== undefined && wordId(word) === wordId(top)
          const rank = rankById.get(wordId(word)) ?? 0
          const sheen = isSelected && !reduceMotion
          return (
            <motion.button
              key={`${run}-${wordId(word)}`}
              type="button"
              data-word={wordId(word)}
              data-word-index={index}
              data-motion={reduceMotion ? "static" : "stagger"}
              aria-pressed={isSelected}
              aria-label={`${word.text}, weight ${word.weight}`}
              onClick={() => select(word)}
              style={{ fontSize }}
              initial={reduceMotion ? false : { opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{
                ...easeSmooth,
                duration: 0.3,
                delay: Math.min(rank * ENTER_STAGGER_SECONDS, ENTER_STAGGER_CAP_SECONDS),
              }}
              className={cn(
                "group inline-flex min-h-11 items-center justify-center px-2 leading-none font-normal transition-[color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none active:scale-[0.98] motion-reduce:active:scale-100",
                variant === "mono" && "font-dotmatrix",
                isSelected
                  ? "text-brand underline decoration-brand underline-offset-4"
                  : isTop
                    ? "text-foreground hover:text-brand"
                    : ratio > 0.55
                      ? "text-foreground/75 hover:text-foreground"
                      : "text-muted-foreground hover:text-foreground",
              )}
            >
              <span className="inline-block transition-transform duration-[var(--duration-micro)] ease-[var(--ease-snappy)] motion-safe:group-hover:-translate-y-px motion-safe:group-focus-visible:-translate-y-px motion-reduce:transition-none">
                {sheen ? (
                  <motion.span
                    data-word-sheen
                    className="inline-block bg-[linear-gradient(100deg,var(--brand)_20%,var(--foreground)_50%,var(--brand)_80%)] bg-[length:250%_100%] bg-clip-text text-transparent"
                    initial={{ backgroundPositionX: "150%" }}
                    animate={{ backgroundPositionX: "-25%" }}
                    transition={{ duration: SHEEN_SECONDS, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {word.text}
                  </motion.span>
                ) : (
                  word.text
                )}
              </span>
            </motion.button>
          )
        })}
      </div>
      {hideReadout ? null : (
        <p
          aria-live="polite"
          className="mt-2 text-center text-xs font-normal text-muted-foreground"
        >
          {selected ? (
            <span key={selectedId} className="s02-pop-in inline">
              <span className="text-foreground">{selected.text}</span>
              {` · weight `}
              <span
                data-slot="word-cloud-weight"
                className="font-dotmatrix tabular-nums"
              >
                {displayWeight}
              </span>
              {selected.hint ? ` · ${selected.hint}` : ""}
            </span>
          ) : (
            "Select a word to see its weight."
          )}
        </p>
      )}
    </div>
  )
}

export { WordCloud }
