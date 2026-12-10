import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@kumi/utils"

import { StreamingCursor } from "../streaming-cursor/streaming-cursor"
import { partialMessageVariants, type PartialMessageVariantProps } from "./partial-message.variants"
import type { PartialMessageProps } from "./partial-message.types"

/* Word-level mount stagger (Split Text, one word at a time): tokens keep
   positional keys, so only newly arrived words mount and settle in; a word that
   grows in place just gains characters instead of replaying. Whitespace stays
   outside the animated spans, so wrapping and pre-wrap are untouched. */
const WORD_ENTER =
  "inline-block animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

function PartialText({ text }: { text: string }) {
  const tokens = text.split(/(\s+)/).filter(Boolean)
  return (
    <>
      {tokens.map((token, index) =>
        /^\s+$/.test(token) ? (
          <React.Fragment key={index}>{token}</React.Fragment>
        ) : (
          <span key={index} data-partial-word className={WORD_ENTER}>
            {token}
          </span>
        )
      )}
    </>
  )
}

function PartialMessage({
  text,
  label = "Still sending…",
  progress,
  showCursor = true,
  children,
  className,
  variant,
  size,
  ...props
}: PartialMessageProps & PartialMessageVariantProps) {
  const reduceMotion = useReducedMotion()
  const clamped = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))

  return (
    <div
      data-slot="partial-message"
      data-state="partial"
      data-progress={clamped}
      data-motion={reduceMotion ? "reduced" : "animated"}
      role="status"
      aria-live="polite"
      className={cn(partialMessageVariants({ variant, size }), className)}
      {...props}
    >
      <p className="min-w-0 whitespace-pre-wrap break-words">
        {children ?? (text ? <PartialText text={text} /> : null)}
        {showCursor ? <StreamingCursor size="sm" className="ml-1" /> : null}
      </p>
      {clamped !== undefined ? (
        <div
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(clamped)}
          aria-label={label}
          className="h-1 w-full overflow-hidden rounded-full bg-muted"
        >
          <div
            data-slot="partial-message-fill"
            data-progress={Math.round(clamped)}
            className="h-full rounded-full bg-brand transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{ width: `${clamped}%` }}
          />
        </div>
      ) : null}
      <p className="flex min-w-0 items-center gap-1.5 text-xs font-normal text-muted-foreground">
        <span
          aria-hidden
          className={cn(
            "size-1.5 shrink-0 rounded-full bg-brand",
            !reduceMotion && "s02-breathe motion-reduce:animate-none"
          )}
        />
        <span
          key={label}
          data-partial-label
          className="min-w-0 truncate s02-overlay-in motion-reduce:animate-none"
        >
          {label}
        </span>
        {clamped !== undefined ? (
          <span className="ml-auto shrink-0 font-dotmatrix text-xs tabular-nums">
            {Math.round(clamped)}%
          </span>
        ) : null}
      </p>
    </div>
  )
}

export { PartialMessage }
