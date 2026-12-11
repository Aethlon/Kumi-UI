import * as React from "react"

import {
  CheckIcon,
  CopyIcon,
  RefreshCwIcon as ArrowsClockwise,
  SparkleIcon as Sparkle,
} from "@kumi/icons"
import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { StreamingText } from "../streaming-text/streaming-text"
import { generatedTextCardVariants, type GeneratedTextCardVariantProps } from "./generated-text-card.variants"
import type { GeneratedTextCardProps } from "./generated-text-card.types"

/**
 * AI text result card: a sparkle header with an AI badge, the result
 * streamed in through StreamingText, and a footer carrying derived
 * word/reading-time/token meta plus Copy and Regenerate actions.
 *
 * Regenerate restarts the stream by remounting StreamingText under a new
 * key; with `texts` it also advances to the next entry in the cycle.
 * Under `prefers-reduced-motion` StreamingText lands the full text at
 * once, so nothing here needs its own motion branch.
 */
function GeneratedTextCard({
  className,
  variant,
  size,
  text,
  texts,
  title = "Generated text",
  badgeLabel = "AI",
  hideBadge = false,
  speed,
  chunk,
  startDelay,
  cursor,
  tokenCount,
  copyLabel = "Copy",
  copiedLabel = "Copied",
  regenerateLabel = "Regenerate",
  emptyLabel = "Nothing generated yet.",
  disabled = false,
  onCopy,
  onRegenerate,
  onComplete,
  loop = false,
  loopDelayMs = 2400,
  ...props
}: GeneratedTextCardProps & GeneratedTextCardVariantProps) {
  const [cycle, setCycle] = React.useState(0)
  const [run, setRun] = React.useState(0)
  const [copied, setCopied] = React.useState(false)

  const sourceTexts = texts && texts.length > 0 ? texts : text !== undefined ? [text] : []
  const index = sourceTexts.length > 0 ? cycle % sourceTexts.length : 0
  const currentText = sourceTexts[index] ?? ""

  const wordCount = currentText.trim() ? currentText.trim().split(/\s+/).length : 0
  const readingMinutes = Math.ceil(wordCount / 200)
  const tokens = tokenCount ?? Math.ceil(currentText.length / 4)

  React.useEffect(() => {
    setCopied(false)
  }, [currentText])

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(timer)
  }, [copied])

  async function handleCopy() {
    if (disabled || !currentText) return
    try {
      await navigator.clipboard.writeText(currentText)
    } catch {
      /* clipboard unavailable */
    }
    onCopy?.(currentText)
    setCopied(true)
  }

  function handleRegenerate() {
    if (disabled || sourceTexts.length === 0) return
    const nextIndex = (cycle + 1) % sourceTexts.length
    setCopied(false)
    setCycle((value) => value + 1)
    setRun((value) => value + 1)
    onRegenerate?.(nextIndex, sourceTexts[nextIndex] ?? currentText)
  }

  return (
    <section
      data-slot="generated-text-card"
      data-variant={variant}
      data-size={size}
      data-cycle={index}
      data-stream-run={run}
      data-copied={copied || undefined}
      aria-label={title}
      className={cn(generatedTextCardVariants({ variant, size }), className)}
      {...props}
    >
      <div data-slot="generated-text-card-header" className="flex items-center gap-2.5">
        <span
          aria-hidden
          className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-brand/10 text-brand"
        >
          <Sparkle size={16} weight="light" />
        </span>
        <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          {hideBadge ? null : (
            <Badge variant="outline" className="font-dotmatrix uppercase">
              <Sparkle size={12} weight="light" aria-hidden data-icon="inline-start" />
              {badgeLabel}
            </Badge>
          )}
        </span>
      </div>

      <div
        data-slot="generated-text-card-body"
        className="mt-3 min-w-0 rounded-lg border border-border/35 bg-background p-3 sm:p-4"
      >
        {currentText ? (
          <p className="text-sm font-normal leading-relaxed text-foreground">
            <StreamingText
              key={`${run}-${index}`}
              text={currentText}
              speed={speed}
              chunk={chunk}
              startDelay={startDelay}
              cursor={cursor}
              loop={loop}
              loopDelayMs={loopDelayMs}
              onComplete={onComplete}
            />
          </p>
        ) : (
          <p className="text-sm font-normal text-muted-foreground">{emptyLabel}</p>
        )}
      </div>

      <div
        data-slot="generated-text-card-footer"
        className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border/35 pt-3"
      >
        <p className="min-w-0 font-dotmatrix text-xs text-muted-foreground">
          {wordCount} {wordCount === 1 ? "word" : "words"} {"·"} {readingMinutes} min read {"·"}{" "}
          {tokens} tokens
        </p>
        <div className="ml-auto flex shrink-0 items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="xs"
            onClick={handleCopy}
            className="min-h-11"
            disabled={disabled || !currentText}
          >
            {copied ? <CheckIcon key="copied" className="s02-check-pop text-brand motion-reduce:animate-none" /> : <CopyIcon />}
            <span aria-live="polite">{copied ? copiedLabel : copyLabel}</span>
          </Button>
          <Button
            type="button"
            variant="secondary"
            size="xs"
            onClick={handleRegenerate}
            className="min-h-11"
            disabled={disabled || sourceTexts.length === 0}
          >
            <ArrowsClockwise size={16} weight="light" aria-hidden data-icon="inline-start" />
            {regenerateLabel}
          </Button>
        </div>
      </div>
    </section>
  )
}

export { GeneratedTextCard }
