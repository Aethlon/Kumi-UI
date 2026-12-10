import * as React from "react"
import { CaretDown, CaretUp, MagnifyingGlass, X } from "@phosphor-icons/react"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import { logSearchVariants, type LogSearchVariantProps } from "./log-search.variants"
import type { LogSearchProps } from "./log-search.types"

const NAV_BUTTON =
  "inline-flex size-7 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-40 motion-reduce:transition-none"

/*
 * LogSearch — search field for log text with a live match count and
 * prev/next navigation. Enter jumps to the next match, Shift+Enter to
 * the previous, Escape clears. The parent owns matching and scrolling;
 * LogViewerPro wires this to its filtered rows.
 */
function LogSearch({
  value,
  defaultValue = "",
  onValueChange,
  placeholder = "Search logs…",
  matchCount,
  currentMatch,
  onNext,
  onPrev,
  disabled = false,
  inputLabel = "Search logs",
  variant,
  size,
  className,
  ...props
}: LogSearchProps & LogSearchVariantProps) {
  const [internal, setInternal] = React.useState(defaultValue)
  const query = value ?? internal
  const hasQuery = query.length > 0
  const navDisabled = disabled || matchCount === 0

  function setQuery(next: string) {
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault()
      if (event.shiftKey) onPrev?.()
      else onNext?.()
    } else if (event.key === "Escape" && hasQuery) {
      event.preventDefault()
      setQuery("")
    }
  }

  const countText =
    matchCount === undefined
      ? null
      : String(matchCount === 0 ? 0 : Math.min(Math.max(currentMatch ?? 1, 1), matchCount)) + " / " + String(matchCount)

  return (
    <div data-slot="log-search" className={cn(logSearchVariants({ variant, size }), className)} {...props}>
      <div className="relative min-w-0 flex-1">
        <MagnifyingGlass
          aria-hidden
          size={14}
          weight="light"
          className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
        />
        <Input
          aria-label={inputLabel}
          type="search"
          placeholder={placeholder}
          value={query}
          disabled={disabled}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={handleKeyDown}
          className="min-h-9 pr-8 pl-8 font-dotmatrix text-xs sm:min-h-8 [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
        />
        {hasQuery && !disabled ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => setQuery("")}
            className="absolute top-1/2 right-1 inline-flex size-6 -translate-y-1/2 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none"
          >
            <X aria-hidden size={12} weight="light" />
          </button>
        ) : null}
      </div>
      {countText !== null ? (
        <span
          data-slot="log-search-count"
          aria-live="polite"
          className="shrink-0 px-0.5 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
        >
          {countText}
        </span>
      ) : null}
      <button type="button" aria-label="Previous match" onClick={onPrev} disabled={navDisabled} className={NAV_BUTTON}>
        <CaretUp aria-hidden size={14} weight="light" />
      </button>
      <button type="button" aria-label="Next match" onClick={onNext} disabled={navDisabled} className={NAV_BUTTON}>
        <CaretDown aria-hidden size={14} weight="light" />
      </button>
    </div>
  )
}

export { LogSearch }
