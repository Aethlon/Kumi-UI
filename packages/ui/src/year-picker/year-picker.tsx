import * as React from "react"
import {
  CalendarBlankIcon as CalendarBlank,
  ChevronDownIcon as CaretDown,
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { yearPickerVariants, yearOptionVariants, type YearPickerVariantProps } from "./year-picker.variants"
import type { YearPickerProps } from "./year-picker.types"

/** First year of the 12-year window containing a year (decade-aligned). */
function decadeWindowStart(year: number): number {
  return Math.floor(year / 10) * 10
}

function validateYearValue(
  value: number | null,
  options?: { required?: boolean; min?: number; max?: number },
): string | null {
  if (value === null) return options?.required ? "Choose a year." : null
  if (!Number.isInteger(value)) return "Choose a whole year."
  if (options?.min !== undefined && value < options.min) return "Choose a year on or after " + options.min + "."
  if (options?.max !== undefined && value > options.max) return "Choose a year on or before " + options.max + "."
  return null
}

const navButtonClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-40 sm:size-8"

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Exit runs the menu-out tier (--duration-menu-exit, 200ms) then unmounts —
   the floating-surface contract (OVERLAY-INTERACTION §6). */
const PANEL_EXIT_MS = 200

function YearPicker({
  className,
  label,
  hint,
  error,
  size,
  value,
  defaultValue,
  min,
  max,
  required,
  placeholder = "Select year",
  disabled = false,
  onValueChange,
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  ...props
}: YearPickerProps & YearPickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const labelId = id + "-label"
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const today = new Date()
  const todayYear = today.getFullYear()
  const [touched, setTouched] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [mounted, setMounted] = React.useState(false)
  const closeTimerRef = React.useRef<number | undefined>(undefined)
  const [internal, setInternal] = React.useState<number | null>(defaultValue ?? null)
  const rootRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  React.useEffect(() => () => window.clearTimeout(closeTimerRef.current), [])

  function openPanel() {
    window.clearTimeout(closeTimerRef.current)
    setMounted(true)
    setOpen(true)
  }

  function closePanel() {
    setOpen(false)
    if (prefersReducedMotion()) {
      setMounted(false)
      return
    }
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => setMounted(false), PANEL_EXIT_MS)
  }

  const current = value !== undefined ? value : internal
  const [viewStart, setViewStart] = React.useState<number>(() =>
    decadeWindowStart(current ?? todayYear),
  )

  React.useEffect(() => {
    if (current !== null && current !== undefined) setViewStart(decadeWindowStart(current))
  }, [current])

  React.useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) closePanel()
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [open])

  const validationError = validateYearValue(current ?? null, { required, min, max })
  const shownError = error ?? (touched ? validationError : undefined)
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy
  const years = Array.from({ length: 12 }, (_, i) => viewStart + i)

  function commit(next: number | null) {
    if (value === undefined) setInternal(next)
    if (next !== null) setViewStart(decadeWindowStart(next))
    onValueChange?.(next)
  }

  function pick(year: number) {
    commit(year)
    closePanel()
    triggerRef.current?.focus()
  }

  function clear() {
    commit(null)
    closePanel()
    triggerRef.current?.focus()
  }

  function goToday() {
    commit(todayYear)
    closePanel()
    triggerRef.current?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault()
      closePanel()
      triggerRef.current?.focus()
    }
  }

  function handleBlur(event: React.FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget as Node | null
    if (!next || !rootRef.current?.contains(next)) setTouched(true)
  }

  return (
    <div
      ref={rootRef}
      data-slot="year-picker"
      className={cn(yearPickerVariants({ size }), className)}
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      {...props}
    >
      {label ? (
        <span id={labelId} className="text-sm font-normal text-foreground">
          {label}
          {required ? (
            <span aria-hidden className="text-rx-rose"> *</span>
          ) : null}
        </span>
      ) : null}
      <button
        ref={triggerRef}
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby={label ? labelId : undefined}
        aria-describedby={describedBy}
        aria-invalid={shownError ? true : undefined}
        onClick={() => (open ? closePanel() : openPanel())}
        className="flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg bg-muted/45 px-3 py-1.5 text-sm font-normal text-foreground caret-foreground outline-none transition-[background-color,box-shadow,color] duration-200 ease-[var(--ease-snappy)] hover:bg-muted/65 focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:ring-2 aria-invalid:ring-foreground/25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-9"
      >
        <CalendarBlank size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <span
          key={current === null || current === undefined ? "empty" : String(current)}
          className={cn(
            "s02-pop-in min-w-0 flex-1 truncate text-left motion-reduce:animate-none",
            (current === null || current === undefined) && "text-muted-foreground/75",
          )}
        >
          {current === null || current === undefined ? placeholder : String(current)}
        </span>
        <span aria-hidden className="font-dotmatrix text-xs text-muted-foreground">
          {current === null || current === undefined ? "" : viewStart + "–" + (viewStart + 11)}
        </span>
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className={cn("shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]", open && "rotate-180")}
        />
      </button>
      {mounted && !disabled ? (
        <div
          role="dialog"
          aria-label="Choose year"
          data-open={open || undefined}
          data-closed={open ? undefined : ""}
          className={cn(
            open ? "s02-menu-in" : "s02-menu-out",
            "absolute inset-x-0 top-full z-50 mt-2 max-w-[calc(100vw-1.5rem)] rounded-lg border border-border/35 bg-card p-3 shadow-[var(--shadow-card)] motion-reduce:animate-none",
            !open && "pointer-events-none",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <button type="button" aria-label="Previous decade" className={navButtonClass} onClick={() => setViewStart((y) => y - 12)}>
              <CaretLeft size={16} weight="light" aria-hidden />
            </button>
            <span key={viewStart} className="s02-pop-in font-dotmatrix text-sm font-normal text-foreground motion-reduce:animate-none">
              {viewStart}–{viewStart + 11}
            </span>
            <button type="button" aria-label="Next decade" className={navButtonClass} onClick={() => setViewStart((y) => y + 12)}>
              <CaretRight size={16} weight="light" aria-hidden />
            </button>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {years.map((year) => {
              const isSelected = current === year
              const outOfRange = (min !== undefined && year < min) || (max !== undefined && year > max)
              return (
                <button
                  key={year}
                  type="button"
                  aria-pressed={isSelected}
                  aria-current={year === todayYear ? "date" : undefined}
                  disabled={outOfRange}
                  onClick={() => pick(year)}
                  className={cn(yearOptionVariants({ selected: isSelected }), year === todayYear && "ring-1 ring-ring/50 font-dotmatrix")}
                >
                  {year}
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-border/35 pt-3">
            <button
              type="button"
              disabled={current === null || current === undefined}
              onClick={clear}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100 disabled:pointer-events-none disabled:opacity-40 sm:min-h-8"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={goToday}
              className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-normal text-muted-foreground outline-none transition-[background-color,color,transform] duration-[120ms] ease-[var(--ease-snappy)] hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100 sm:min-h-8"
            >
              This year
            </button>
          </div>
        </div>
      ) : null}
      <div
        data-slot="year-picker-message"
        data-open={shownError !== undefined || hint !== undefined || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError !== undefined || hint !== undefined
            ? "[grid-template-rows:1fr] opacity-100"
            : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="text-sm font-normal text-destructive">
              {shownError}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : (
            <p aria-hidden className="text-xs font-normal">
              &nbsp;
            </p>
          )}
        </div>
      </div>
    </div>
  )
}

export { YearPicker }

