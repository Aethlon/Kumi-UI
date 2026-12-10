import * as React from "react"

import { cn } from "@kumi/utils"

import { Textarea } from "../textarea/textarea"
import type { CharCountProps } from "./char-count.types"
import { charCountVariants, type CharCountVariantProps } from "./char-count.variants"

/** Counts Unicode code points so emoji are not double-counted. */
export function countCharacters(text: string): number {
  return [...text].length
}

function CharCount({
  value,
  defaultValue = "",
  onChange,
  maxLength = 280,
  warnRatio = 0.85,
  label = "Message",
  placeholder = "Write a message…",
  id,
  showInput = true,
  count,
  disabled,
  className,
  variant,
  size,
}: CharCountProps & CharCountVariantProps) {
  const reactId = React.useId()
  const inputId = id ?? `char-count-${reactId.replace(/:/g, "")}`
  const counterId = `${inputId}-counter`
  const [internal, setInternal] = React.useState(defaultValue)
  const text = value ?? internal

  const shownCount = count ?? countCharacters(text)
  const remaining = maxLength - shownCount
  const over = remaining < 0
  const warn = !over && maxLength > 0 && shownCount / maxLength >= warnRatio
  const percent = maxLength > 0 ? Math.min(100, (shownCount / maxLength) * 100) : 0

  function handleChange(next: string) {
    if (value === undefined) setInternal(next)
    onChange?.(next)
  }

  return (
    <div data-slot="char-count" className={cn(charCountVariants({ variant, size }), className)}>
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
          aria-label="Character usage"
          aria-valuemin={0}
          aria-valuemax={maxLength}
          aria-valuenow={Math.min(shownCount, maxLength)}
        >
          <div
            data-slot="char-count-bar"
            className={cn(
              "h-full rounded-lg transition-[width,background-color] duration-200 ease-[var(--ease-snappy)]",
              over ? "bg-rx-rose" : warn ? "bg-rx-amber" : "bg-brand",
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
          <span data-slot="char-count-value">
            {shownCount} / {maxLength}
          </span>{" "}
          ·{" "}
          <span data-slot="char-count-remaining">
            {over ? `${remaining} over` : `${remaining} left`}
          </span>
        </p>
      </div>
    </div>
  )
}

export { CharCount }
