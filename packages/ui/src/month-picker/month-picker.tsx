import * as React from "react"
import {
  CalendarBlankIcon as CalendarBlank,
  ChevronDownIcon as CaretDown,
  ChevronLeftIcon as CaretLeft,
  ChevronRightIcon as CaretRight,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { monthPickerVariants, monthOptionVariants, type MonthPickerVariantProps } from "./month-picker.variants"
import type { MonthPickerProps } from "./month-picker.types"

const MONTH_LABELS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"] as const

/** Parse a "YYYY-MM" value into { year, month } (month 1–12), or null. */
function parseMonthValue(value: string | null | undefined): { year: number; month: number } | null {
  if (!value) return null
  const match = /^(\d{4})-(\d{2})$/.exec(value)
  if (!match) return null
  const year = Number(match[1])
  const month = Number(match[2])
  if (month < 1 || month > 12) return null
  return { year, month }
}

/** Format a year/month pair as "YYYY-MM". */
function formatMonthValue(year: number, month: number): string {
  return String(year).padStart(4, "0") + "-" + String(month).padStart(2, "0")
}

function validateMonthValue(
  value: string | null,
  options?: { required?: boolean; min?: string; max?: string },
): string | null {
  if (!value) return options?.required ? "Choose a month." : null
  if (!parseMonthValue(value)) return "Choose a month as YYYY-MM."
  if (options?.min && value < options.min) return "Choose a month on or after " + options.min + "."
  if (options?.max && value > options.max) return "Choose a month on or before " + options.max + "."
  return null
}

const navButtonClass =
  "inline-flex size-11 shrink-0 items-center justify-center rounded-md text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-accent-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 sm:size-7"

function MonthPicker({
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
  placeholder = "Select month",
  disabled = false,
  onValueChange,
  id: idProp,
  "aria-describedby": ariaDescribedBy,
  ...props
}: MonthPickerProps & MonthPickerVariantProps) {
  const generatedId = React.useId().replace(/:/g, "")
  const id = idProp ?? generatedId
  const labelId = id + "-label"
  const hintId = id + "-hint"
  const errorId = id + "-error"
  const today = new Date()
  const [touched, setTouched] = React.useState(false)
  const [open, setOpen] = React.useState(false)
  const [internal, setInternal] = React.useState<string>(defaultValue ?? "")
  const rootRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)

  const current = value !== undefined ? value ?? "" : internal
  const selected = parseMonthValue(current)
  const [viewYear, setViewYear] = React.useState<number>(() => selected?.year ?? today.getFullYear())

  React.useEffect(() => {
    if (selected) setViewYear(selected.year)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current])

  // Floating-surface presence: keep the panel mounted briefly on close so
  // the s02-menu-out exit plays on data-closed before unmount (140ms).
  const [closing, setClosing] = React.useState(false)
  const wasOpenRef = React.useRef(false)
  React.useEffect(() => {
    if (open) {
      wasOpenRef.current = true
      setClosing(false)
      return
    }
    if (!wasOpenRef.current) return
    wasOpenRef.current = false
    setClosing(true)
    const timer = window.setTimeout(() => setClosing(false), 140)
    return () => window.clearTimeout(timer)
  }, [open])
  const panelVisible = open || closing

  React.useEffect(() => {
    if (!open) return
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false)
    }
    document.addEventListener("mousedown", onPointerDown)
    return () => document.removeEventListener("mousedown", onPointerDown)
  }, [open])

  const validationError = validateMonthValue(current || null, { required, min, max })
  const shownError = error ?? (touched ? validationError : undefined)
  const describedBy = shownError ? errorId : hint ? hintId : ariaDescribedBy
  const displayText = selected ? MONTH_LABELS[selected.month - 1] + " " + selected.year : placeholder

  function commit(next: string | null) {
    if (value === undefined) setInternal(next ?? "")
    if (next) {
      const parsed = parseMonthValue(next)
      if (parsed) setViewYear(parsed.year)
    }
    onValueChange?.(next)
  }

  function pick(month: number) {
    commit(formatMonthValue(viewYear, month))
    setOpen(false)
    triggerRef.current?.focus()
  }

  function clear() {
    commit(null)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function goToday() {
    commit(formatMonthValue(today.getFullYear(), today.getMonth() + 1))
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "Escape" && open) {
      event.preventDefault()
      setOpen(false)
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
      data-slot="month-picker"
      className={cn(monthPickerVariants({ size }), className)}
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
        onClick={() => setOpen((v) => !v)}
        className="flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg bg-muted/45 px-3 py-1.5 text-sm font-normal text-foreground caret-foreground outline-none transition-[background-color,box-shadow,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-muted/65 focus-visible:bg-card focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99] aria-invalid:ring-2 aria-invalid:ring-foreground/25 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 sm:min-h-9"
      >
        <CalendarBlank size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
        <span className={cn("min-w-0 flex-1 truncate text-left", !selected && "text-muted-foreground/75")}>{displayText}</span>
        <CaretDown
          size={16}
          weight="light"
          aria-hidden
          className={cn("shrink-0 text-muted-foreground transition-transform duration-200 ease-[var(--ease-snappy)]", open && "rotate-180")}
        />
      </button>
      {panelVisible && !disabled ? (
        <div
          role="dialog"
          aria-label="Choose month"
          data-open={open || undefined}
          data-closed={!open || undefined}
          data-slot="month-picker-panel"
          aria-hidden={!open || undefined}
          inert={!open || undefined}
          className={cn(
            "absolute inset-x-0 top-full z-50 mt-2 rounded-lg border border-border/35 bg-card p-3 shadow-[var(--shadow-card)] motion-reduce:animate-none",
            open ? "s02-menu-in" : "s02-menu-out",
          )}
        >
          <div className="flex items-center justify-between gap-2">
            <button type="button" aria-label="Previous year" className={navButtonClass} onClick={() => setViewYear((y) => y - 1)}>
              <CaretLeft size={16} weight="light" aria-hidden />
            </button>
            <span className="font-dotmatrix text-sm font-normal text-foreground">{viewYear}</span>
            <button type="button" aria-label="Next year" className={navButtonClass} onClick={() => setViewYear((y) => y + 1)}>
              <CaretRight size={16} weight="light" aria-hidden />
            </button>
          </div>
          <div className="mt-2 grid grid-cols-3 gap-1">
            {MONTH_LABELS.map((name, index) => {
              const month = index + 1
              const cell = formatMonthValue(viewYear, month)
              const isSelected = selected !== null && selected.year === viewYear && selected.month === month
              const outOfRange = (min !== undefined && cell < min) || (max !== undefined && cell > max)
              return (
                <button
                  key={name}
                  type="button"
                  aria-pressed={isSelected}
                  disabled={outOfRange}
                  onClick={() => pick(month)}
                  className={cn(monthOptionVariants({ selected: isSelected }))}
                >
                  {name}
                </button>
              )
            })}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-border/35 pt-3">
            <button
              type="button"
              disabled={!current}
              onClick={clear}
              className="inline-flex min-h-11 items-center rounded-md px-3 py-1 text-sm font-normal text-muted-foreground outline-none transition-[color,transform,background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 sm:min-h-8"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={goToday}
              className="inline-flex min-h-11 items-center rounded-md px-3 py-1 text-sm font-normal text-muted-foreground outline-none transition-[color,transform,background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:min-h-8"
            >
              Today
            </button>
          </div>
        </div>
      ) : null}
      <div
        data-slot="month-picker-feedback"
        data-open={shownError || hint ? true : undefined}
        data-closed={!shownError && !hint ? true : undefined}
        aria-hidden={!shownError && !hint || undefined}
        inert={!shownError && !hint || undefined}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          shownError || hint ? "[grid-template-rows:1fr] opacity-100" : "[grid-template-rows:0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {shownError ? (
            <p id={errorId} role="alert" className="flex items-center gap-1.5 text-sm font-normal text-destructive">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-rx-rose" />
              {shownError}
            </p>
          ) : hint ? (
            <p id={hintId} className="text-xs font-normal text-muted-foreground">
              {hint}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { MonthPicker }

