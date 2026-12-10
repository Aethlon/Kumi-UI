import { cn } from "@kumi/utils"

import { wordCountVariants, type WordCountVariantProps } from "./word-count.variants"
import type { WordCountProps } from "./word-count.types"

/*
 * WordCount — live words / characters / reading-time readout computed from
 * a value prop. Over-limit measurements turn the offending figure into the
 * destructive signal colour; the summary is announced politely.
 */
function countWords(value: string): number {
  const trimmed = value.trim()
  if (trimmed === "") return 0
  return trimmed.split(/\s+/).length
}

function formatReadTime(words: number, wordsPerMinute: number): string {
  if (words === 0) return "0 sec read"
  const minutes = words / Math.max(wordsPerMinute, 1)
  if (minutes < 1) return "< 1 min read"
  const rounded = Math.ceil(minutes)
  return `${rounded} min read`
}

function WordCount({
  value,
  maxWords,
  maxCharacters,
  showWords = true,
  showCharacters = true,
  showReadTime = true,
  wordsPerMinute = 200,
  variant,
  size,
  className,
  ...props
}: WordCountProps & WordCountVariantProps) {
  const words = countWords(value)
  const characters = value.length
  const readTime = formatReadTime(words, wordsPerMinute)
  const overWords = maxWords !== undefined && words > maxWords
  const overCharacters = maxCharacters !== undefined && characters > maxCharacters

  const parts: string[] = []
  if (showWords) parts.push(`${words} ${words === 1 ? "word" : "words"}${overWords ? `, over limit ${maxWords}` : ""}`)
  if (showCharacters) {
    parts.push(`${characters} ${characters === 1 ? "char" : "chars"}${overCharacters ? `, over limit ${maxCharacters}` : ""}`)
  }
  if (showReadTime) parts.push(readTime)

  const segments: Array<{ key: string; text: string; over: boolean }> = []
  if (showWords) {
    segments.push({ key: "words", text: `${words} ${words === 1 ? "word" : "words"}${maxWords !== undefined ? ` / ${maxWords}` : ""}`, over: overWords })
  }
  if (showCharacters) {
    segments.push({ key: "chars", text: `${characters} ${characters === 1 ? "char" : "chars"}${maxCharacters !== undefined ? ` / ${maxCharacters}` : ""}`, over: overCharacters })
  }
  if (showReadTime) segments.push({ key: "read", text: readTime, over: false })
  const overLimit = overWords || overCharacters

  return (
    <span
      data-slot="word-count"
      data-state={overLimit ? "over" : "ok"}
      data-over-limit={overLimit || undefined}
      role="status"
      aria-live="polite"
      aria-label={parts.join(", ")}
      className={cn(wordCountVariants({ variant, size }), "font-dotmatrix text-muted-foreground", className)}
      {...props}
    >
      {segments.map((segment, index) => (
        <span
          key={segment.key}
          data-slot={`word-count-${segment.key}`}
          data-over={segment.over || undefined}
          className="inline-flex items-center gap-1.5"
        >
          {index > 0 ? (
            <span aria-hidden className="text-muted-foreground/60">
              ·
            </span>
          ) : null}
          {segment.over ? (
            <span
              aria-hidden="true"
              data-slot="word-count-dot"
              className="size-1.5 shrink-0 rounded-full bg-rx-rose s02-pop-in"
              style={{ animationDuration: "var(--duration-micro)" }}
            />
          ) : null}
          <span
            key={segment.text}
            className={cn("inline-block tabular-nums s02-pop-in", segment.over && "text-rx-rose")}
            style={{ animationDuration: "var(--duration-micro)" }}
          >
            {segment.text}
          </span>
          {segment.over ? (
            <span key={`over-${segment.text}`} className="text-rx-rose s02-pop-in">
              over limit
            </span>
          ) : null}
        </span>
      ))}
      {segments.length === 0 ? <span className="tabular-nums">0 words</span> : null}
    </span>
  )
}

export { WordCount }
