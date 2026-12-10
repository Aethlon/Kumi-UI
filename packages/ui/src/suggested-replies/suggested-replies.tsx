import * as React from "react"
import { Sparkle, X } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { suggestedRepliesVariants, type SuggestedRepliesVariantProps } from "./suggested-replies.variants"
import type { SuggestedRepliesProps } from "./suggested-replies.types"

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
  const visible = suggestions.filter((suggestion) => !dismissed.has(suggestion.id))

  if (visible.length === 0) return null

  function dismiss(id: string) {
    setDismissed((previous) => new Set(previous).add(id))
    onDismiss?.(id)
  }

  return (
    <div
      data-slot="suggested-replies"
      data-count={visible.length}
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
        <Badge variant="secondary" className="ml-auto shrink-0 font-dotmatrix">
          {visible.length}
        </Badge>
      </div>
      {visible.map((suggestion) => (
        <div
          key={suggestion.id}
          data-suggestion-id={suggestion.id}
          className="flex items-center gap-2 rounded-md px-1.5 py-1 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent/60"
        >
          <p className="min-w-0 flex-1 text-sm font-normal break-words text-foreground">{suggestion.text}</p>
          {suggestion.confidence !== undefined ? (
            <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
              {Math.round(suggestion.confidence * 100)}%
            </span>
          ) : null}
          <Button
            type="button"
            variant="secondary"
            size="xs"
            disabled={disabled}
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
            disabled={disabled}
            aria-label="Dismiss suggestion"
            onClick={() => dismiss(suggestion.id)}
            className="shrink-0 text-muted-foreground hover:text-foreground"
          >
            <X size={13} weight="light" aria-hidden />
          </Button>
        </div>
      ))}
    </div>
  )
}

export { SuggestedReplies }
