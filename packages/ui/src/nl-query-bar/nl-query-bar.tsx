import * as React from "react"
import { Loader2Icon as CircleNotch, SparkleIcon as Sparkle } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import {
  nlQueryBarVariants,
  nlQuerySuggestionVariants,
  type NlQueryBarVariantProps,
} from "./nl-query-bar.variants"
import type { NlQueryBarProps } from "./nl-query-bar.types"

function NlQueryBar({
  className,
  id,
  variant,
  size,
  label = "Ask in plain language",
  placeholder = "Ask anything about your data…",
  value,
  defaultValue = "",
  onValueChange,
  onAsk,
  suggestions,
  resultCount,
  isLoading = false,
}: NlQueryBarProps & NlQueryBarVariantProps) {
  const [internalValue, setInternalValue] = React.useState(defaultValue)
  const [submittedQuery, setSubmittedQuery] = React.useState<string | null>(null)
  const currentValue = value ?? internalValue

  function submitQuery(query: string) {
    const trimmed = query.trim()
    if (!trimmed || isLoading) return
    setSubmittedQuery(trimmed)
    onAsk?.(trimmed)
    if (value === undefined) setInternalValue(trimmed)
    onValueChange?.(trimmed)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    submitQuery(currentValue)
  }

  function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
    if (value === undefined) setInternalValue(event.target.value)
    onValueChange?.(event.target.value)
  }

  return (
    <form
      id={id}
      data-slot="nl-query-bar"
      onSubmit={handleSubmit}
      className={cn(nlQueryBarVariants({ variant, size }), className)}
    >
      <div className="flex min-w-0 gap-2">
        <Input
          aria-label={label}
          placeholder={placeholder}
          value={currentValue}
          onChange={handleChange}
          disabled={isLoading}
          className="min-w-0 flex-1"
        />
        <Button type="submit" disabled={isLoading || !currentValue.trim()} className="shrink-0">
          {isLoading ? (
            <CircleNotch
              size={14}
              weight="light"
              aria-hidden
              data-icon="inline-start"
              className="animate-spin motion-reduce:animate-none"
            />
          ) : (
            <Sparkle size={14} weight="light" aria-hidden data-icon="inline-start" />
          )}
          {isLoading ? "Asking…" : "Ask"}
        </Button>
      </div>

      {submittedQuery ? (
        <p
          data-slot="nl-query-readout"
          aria-live="polite"
          className="s02-pop-in mt-2.5 flex min-w-0 items-center gap-2 text-sm font-normal text-foreground"
        >
          <Sparkle size={14} weight="light" aria-hidden className="shrink-0 text-rx-sky" />
          <span className="truncate">{submittedQuery}</span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {resultCount !== undefined ? `${resultCount} rows` : "ready"}
          </span>
        </p>
      ) : null}

      {suggestions && suggestions.length > 0 ? (
        <div className="mt-2.5 flex flex-wrap gap-2" aria-label="Suggested questions">
          {suggestions.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              className={nlQuerySuggestionVariants()}
              onClick={() => submitQuery(suggestion)}
            >
              {suggestion}
            </button>
          ))}
        </div>
      ) : null}
    </form>
  )
}

export { NlQueryBar }
