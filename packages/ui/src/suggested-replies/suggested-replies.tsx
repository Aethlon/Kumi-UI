import * as React from "react"
import { SparkleIcon as Sparkle, XIcon as X } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { suggestedRepliesVariants, type SuggestedRepliesVariantProps } from "./suggested-replies.variants"
import type { SuggestedRepliesProps } from "./suggested-replies.types"

/* A dismissed row plays a short eased exit (`data-leaving`) before it leaves
   the tree, so dismissal is visible instead of a snap. The callback still
   fires immediately; only the unmount waits for the tween. */
const LEAVE_MS = 200

function SuggestedReplies({
  suggestions,
  onApply,
  onDismiss,
  label = "Suggested replies",
  disabled = false,
  className,
  variant,
  size,
  ...props
}: SuggestedRepliesProps & SuggestedRepliesVariantProps) {
  const [dismissed, setDismissed] = React.useState<Set<string>>(() => new Set())
  const [leaving, setLeaving] = React.useState<Set<string>>(() => new Set())
  const timersRef = React.useRef<Map<string, number>>(new Map())
  const visible = suggestions.filter((suggestion) => !dismissed.has(suggestion.id))

  React.useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
      timers.clear()
    }
  }, [])

  if (visible.length === 0) return null

  function dismiss(id: string) {
    if (disabled || leaving.has(id) || dismissed.has(id)) return
    setLeaving((previous) => new Set(previous).add(id))
    onDismiss?.(id)
    const delay =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
        ? 0
        : LEAVE_MS
    const timer = window.setTimeout(() => {
      timersRef.current.delete(id)
      setDismissed((previous) => new Set(previous).add(id))
      setLeaving((previous) => {
        const next = new Set(previous)
        next.delete(id)
        return next
      })
    }, delay)
    timersRef.current.set(id, timer)
  }

  return (
    <div
      data-slot="suggested-replies"
      data-count={visible.length}
      data-leaving-count={leaving.size || undefined}
      role="group"
      aria-label={label}
      className={cn(suggestedRepliesVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-center gap-1.5 px-1.5 py-1">
        <Sparkle size={14} weight="light" className="shrink-0 text-brand" aria-hidden />
        <span className="min-w-0 truncate font-dotmatrix text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          {label}
        </span>
        <Badge
          key={visible.length}
          variant="secondary"
          className="ml-auto shrink-0 font-dotmatrix animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"
        >
          {visible.length}
        </Badge>
      </div>
      {visible.map((suggestion) => {
        const isLeaving = leaving.has(suggestion.id)
        return (
          <div
            key={suggestion.id}
            data-suggestion-id={suggestion.id}
            data-leaving={isLeaving || undefined}
            aria-hidden={isLeaving || undefined}
            inert={isLeaving || undefined}
            className={cn(
              "flex items-center gap-2 rounded-md px-1.5 py-1 transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)] animate-[s02-item-in_240ms_var(--ease-snappy)_both] hover:bg-accent/60 focus-within:bg-accent/60 motion-reduce:animate-none motion-reduce:transition-none",
              isLeaving &&
                "pointer-events-none translate-x-1 opacity-0 duration-[160ms] ease-[var(--ease-exit)] motion-reduce:translate-x-0 motion-reduce:opacity-100",
            )}
          >
            <p className="min-w-0 flex-1 text-sm font-normal break-words text-foreground">{suggestion.text}</p>
            {suggestion.confidence !== undefined ? (
              <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {Math.round(suggestion.confidence * 100)}%
              </span>
            ) : null}
            <Button
              type="button"
              variant="secondary"
              size="xs"
              disabled={disabled || isLeaving}
              aria-label={`Apply suggestion: ${suggestion.text}`}
              onClick={() => onApply?.(suggestion)}
              className="shrink-0"
            >
              Apply
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              disabled={disabled || isLeaving}
              aria-label="Dismiss suggestion"
              onClick={() => dismiss(suggestion.id)}
              className="shrink-0 text-muted-foreground hover:text-foreground"
            >
              <X size={13} weight="light" aria-hidden />
            </Button>
          </div>
        )
      })}
    </div>
  )
}

export { SuggestedReplies }
