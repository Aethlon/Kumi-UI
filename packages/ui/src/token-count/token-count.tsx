import * as React from "react"

import { cn } from "@kumi/utils"

import { Textarea } from "../textarea/textarea"
import type { TokenCountProps } from "./token-count.types"
import { tokenCountVariants, type TokenCountVariantProps } from "./token-count.variants"

/**
 * Deterministic token estimate (~4 chars/token, min 1 per word chunk).
 * This is a budgeting heuristic, not a tokenizer — label it with “~”.
 */
export function estimateTokens(text: string): number {
  const trimmed = text.trim()
  if (!trimmed) return 0
  const byChars = Math.ceil([...trimmed].length / 4)
  const byWords = trimmed.split(/\s+/).filter(Boolean).length
  return Math.max(byChars, byWords, 1)
}

function formatNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n)
}

function TokenCount({
  value,
  defaultValue = "",
  onChange,
  maxTokens = 4096,
  warnRatio = 0.85,
  label = "Prompt",
  placeholder = "Write a prompt to estimate its tokens…",
  id,
  showInput = true,
  tokens,
  disabled,
  className,
  variant,
  size,
}: TokenCountProps & TokenCountVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? `token-count-${reactId.replace(/:/g, "")}`
  const counterId = `${inputId}-counter`
  const [internal, setInternal] = React.useState(defaultValue)
  const text = value ?? internal

  const shownTokens = tokens ?? estimateTokens(text)
  const remaining = maxTokens - shownTokens
  const over = remaining < 0
  const warn = !over && maxTokens > 0 && shownTokens / maxTokens >= warnRatio
  const percent = maxTokens > 0 ? Math.min(100, (shownTokens / maxTokens) * 100) : 0

  function handleChange(next: string) {
    if (value === undefined) setInternal(next)
    onChange?.(next, estimateTokens(next))
  }

  return (
    <div data-slot="token-count" className={cn(tokenCountVariants({ variant, size }), className)}>
      {showInput ? (
        <>
          <label htmlFor={inputId} className="font-normal text-foreground">
            {label}
          </label>
          <Textarea
            id={inputId}
            value={text}
            disabled={disabled}
            placeholder={placeholder}
            aria-describedby={counterId}
            aria-invalid={over || undefined}
            onChange={(event) => handleChange(event.target.value)}
          />
        </>
      ) : null}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div
          className="h-1 min-w-10 flex-1 overflow-hidden rounded-lg bg-muted"
          role="progressbar"
          aria-label="Token usage"
          aria-valuemin={0}
          aria-valuemax={maxTokens}
          aria-valuenow={Math.min(shownTokens, maxTokens)}
        >
          <div
            data-slot="token-count-bar"
            className={cn(
              "h-full rounded-lg transition-[width,background-color] duration-200 ease-[var(--ease-snappy)]",
              over ? "bg-rx-rose" : warn ? "bg-rx-amber" : "bg-rx-sky",
            )}
            style={{ width: `${percent}%` }}
          />
        </div>
        <p
          id={counterId}
          aria-live="polite"
          className={cn(
            "font-dotmatrix text-xs whitespace-nowrap text-muted-foreground",
            over && "text-rx-rose",
            warn && "text-rx-amber",
          )}
        >
          <span data-slot="token-count-value">~{formatNumber(shownTokens)} tokens</span>
          <span className="text-muted-foreground"> / {formatNumber(maxTokens)} max</span>
          <span data-slot="token-count-remaining">
            {over ? ` · ${formatNumber(-remaining)} over` : ` · ${formatNumber(remaining)} left`}
          </span>
        </p>
      </div>
    </div>
  )
}

export { TokenCount }
