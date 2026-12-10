import { MagnifyingGlass } from "@phosphor-icons/react"

import { Input } from "../input/input"
import { cn } from "@kumi/utils"

import { logFilterBarVariants, type LogFilterBarVariantProps } from "./log-filter-bar.variants"
import type { LogFilterBarLevel, LogFilterBarProps } from "./log-filter-bar.types"

const LOG_FILTER_BAR_LEVELS: LogFilterBarLevel[] = ["debug", "info", "success", "warn", "error"]

const LEVEL_DOT: Record<LogFilterBarLevel, string> = {
  debug: "bg-muted-foreground/40",
  info: "bg-rx-sky",
  success: "bg-rx-emerald",
  warn: "bg-rx-amber",
  error: "bg-rx-rose",
}

/*
 * LogFilterBar — level chips (with counts) plus an optional search
 * field, wrapping onto one or more lines at 390px. This is the filter
 * chrome LogViewerPro composes; LogViewer itself owns a simpler
 * built-in segmented filter and offers neither counts nor search.
 */
function LogFilterBar({
  selectedLevels,
  onSelectedLevelsChange,
  availableLevels = LOG_FILTER_BAR_LEVELS,
  counts,
  query,
  onQueryChange,
  searchPlaceholder = "Filter lines…",
  variant,
  size,
  className,
  ...props
}: LogFilterBarProps & LogFilterBarVariantProps) {
  function toggle(level: LogFilterBarLevel) {
    const next = selectedLevels.includes(level)
      ? selectedLevels.filter((value) => value !== level)
      : availableLevels.filter((value) => value === level || selectedLevels.includes(value))
    onSelectedLevelsChange?.(next)
  }

  return (
    <div
      data-slot="log-filter-bar"
      role="group"
      aria-label="Filter log lines by level"
      className={cn(logFilterBarVariants({ variant, size }), className)}
      {...props}
    >
      {availableLevels.map((level) => {
        const selected = selectedLevels.includes(level)
        const count = counts?.[level]
        return (
          <button
            key={level}
            type="button"
            data-level={level}
            aria-pressed={selected}
            onClick={() => toggle(level)}
            className={cn(
              "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-lg border px-2.5 font-dotmatrix text-[0.65rem] tracking-wide uppercase transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none",
              selected
                ? "border-border/60 bg-accent text-foreground shadow-[var(--shadow-surface)]"
                : "border-border/35 bg-transparent text-muted-foreground hover:bg-muted hover:text-foreground",
            )}
          >
            <span aria-hidden className={cn("size-1.5 rounded-full", LEVEL_DOT[level])} />
            {level}
            {count !== undefined ? (
              <span className="text-muted-foreground tabular-nums">{count}</span>
            ) : null}
          </button>
        )
      })}
      {onQueryChange ? (
        <div className="relative ml-auto w-full min-w-0 flex-1 basis-40 sm:w-auto sm:max-w-56 sm:flex-none">
          <MagnifyingGlass
            aria-hidden
            size={14}
            weight="light"
            className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
          />
          <Input
            aria-label="Filter log lines by text"
            placeholder={searchPlaceholder}
            value={query ?? ""}
            onChange={(event) => onQueryChange(event.target.value)}
            className="min-h-9 pr-2.5 pl-8 font-dotmatrix text-xs sm:min-h-8"
          />
        </div>
      ) : null}
    </div>
  )
}

export { LogFilterBar }
