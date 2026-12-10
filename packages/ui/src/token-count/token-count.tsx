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
  const state = over ? "over" : warn ? "warn" : "ok"

  function handleChange(next: string) {
    if (value === undefined) setInternal(next)
    onChange?.(next, estimateTokens(next))
  }

  return (
    <div
      data-slot="token-count"
      data-state={state}
      data-tokens={shownTokens}
      className={cn(tokenCountVariants({ variant, size }), className)}
    >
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
          data-slot="token-count-bar-track"
          data-state={state}
          className="h-1 min-w-10 flex-1 overflow-hidden rounded-lg bg-muted"
          role="progressbar"
          aria-label="Token usage"
          aria-valuemin={0}
          aria-valuemax={maxTokens}
          aria-valuenow={Math.min(shownTokens, maxTokens)}
          aria-valuetext={`${formatNumber(shownTokens)} of ${formatNumber(maxTokens)} tokens`}
        >
          <div
            data-slot="token-count-bar"
            className={cn(
              "h-full rounded-lg transition-[width,background-color] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              over ? "bg-rx-rose" : warn ? "bg-rx-amber" : "bg-rx-sky",
            )}
            style={{ width: `${percent}%` }}
          />
        </div>
        <p
          id={counterId}
          aria-live="polite"
          className="font-dotmatrix text-xs whitespace-nowrap text-muted-foreground"
        >
          <span
            key={shownTokens}
            data-slot="token-count-value"
            className="inline-block text-foreground tabular-nums s02-pop-in"
            style={{ animationDuration: "var(--duration-micro)" }}
          >
            ~{formatNumber(shownTokens)} tokens
          </span>
          <span> / {formatNumber(maxTokens)} max</span>
          <span data-slot="token-count-remaining" className="tabular-nums">
            {over ? ` · ${formatNumber(-remaining)} over` : ` · ${formatNumber(remaining)} left`}
          </span>
        </p>
      </div>

      <div
        data-slot="token-count-notice"
        data-state={state}
        aria-live="polite"
        aria-hidden={over || warn ? undefined : true}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          over || warn ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          <p className="flex items-center gap-1.5 text-xs font-normal text-muted-foreground">
            <span
              aria-hidden="true"
              className={cn(
                "size-1.5 shrink-0 rounded-full transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                over ? "bg-rx-rose" : "bg-rx-amber",
              )}
            />
            <span>
              {over
                ? `Over budget by ${formatNumber(-remaining)} tokens`
                : `Near the ${formatNumber(maxTokens)} token limit`}
            </span>
          </p>
        </div>
      </div>
    </div>
  )
}

export { TokenCount }
