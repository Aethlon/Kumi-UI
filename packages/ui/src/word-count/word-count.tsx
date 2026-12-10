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

  return (
    <span
      data-slot="word-count"
      data-over-limit={overWords || overCharacters || undefined}
      role="status"
      aria-live="polite"
      aria-label={parts.join(", ")}
      className={cn(wordCountVariants({ variant, size }), "font-dotmatrix text-muted-foreground", className)}
      {...props}
    >
      {segments.map((segment, index) => (
        <span key={segment.key} className="inline-flex items-center gap-1.5">
          {index > 0 ? (
            <span aria-hidden className="text-muted-foreground/60">
              ·
            </span>
          ) : null}
          <span className={cn("tabular-nums", segment.over && "text-rx-rose")}>{segment.text}</span>
        </span>
      ))}
      {segments.length === 0 ? <span className="tabular-nums">0 words</span> : null}
    </span>
  )
}

export { WordCount }
