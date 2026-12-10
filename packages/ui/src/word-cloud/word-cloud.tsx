import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@kumi/utils"

export interface WordCloudWord {
  id?: string
  text: string
  weight: number
  hint?: string
}

const wordCloudVariants = cva("w-full", {
  variants: {
    variant: {
      default: "",
      mono: "",
    },
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
})

export type WordCloudVariantProps = VariantProps<typeof wordCloudVariants>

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
  const [internalId, setInternalId] = React.useState(defaultSelectedId ?? "")
  const wordId = (word: WordCloudWord) => word.id ?? word.text
  const selectedId = selectedIdProp ?? internalId
  const selected = words.find((word) => wordId(word) === selectedId) ?? null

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
        {words.map((word) => {
          const ratio = (word.weight - min) / range
          const fontSize = `${((minSizeRem + ratio * (maxSizeRem - minSizeRem)) * scale).toFixed(3)}rem`
          const isSelected = wordId(word) === selectedId
          const isTop = top !== undefined && wordId(word) === wordId(top)
          return (
            <button
              key={wordId(word)}
              type="button"
              data-word={wordId(word)}
              aria-pressed={isSelected}
              aria-label={`${word.text}, weight ${word.weight}`}
              onClick={() => select(word)}
              style={{ fontSize }}
              className={cn(
                "leading-none font-normal transition-[color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none motion-safe:hover:-translate-y-px",
                variant === "mono" && "font-dotmatrix",
                isSelected
                  ? "text-brand underline underline-offset-4"
                  : isTop
                    ? "text-foreground hover:text-brand"
                    : ratio > 0.55
                      ? "text-foreground/75 hover:text-foreground"
                      : "text-muted-foreground hover:text-foreground",
              )}
            >
              {word.text}
            </button>
          )
        })}
      </div>
      {hideReadout ? null : (
        <p
          aria-live="polite"
          className="mt-2 text-center text-xs font-normal text-muted-foreground"
        >
          {selected ? (
            <>
              <span className="text-foreground">{selected.text}</span>
              {` · weight `}
              <span className="font-dotmatrix tabular-nums">{selected.weight}</span>
              {selected.hint ? ` · ${selected.hint}` : ""}
            </>
          ) : (
            "Select a word to see its weight."
          )}
        </p>
      )}
    </div>
  )
}

export { WordCloud, wordCloudVariants }
