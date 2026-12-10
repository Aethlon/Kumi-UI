import * as React from "react"

import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { NativeSelect, NativeSelectOption } from "../native-select/native-select"
import { weekPickerVariants, type WeekPickerVariantProps } from "./week-picker.variants"
import type { WeekPickerProps, WeekValue } from "./week-picker.types"

/** ISO weeks in a year: Dec 28 always falls in the year's last week. */
function weeksInYear(year: number): number {
  const dec28 = new Date(Date.UTC(year, 11, 28))
  const day = dec28.getUTCDay() || 7
  dec28.setUTCDate(dec28.getUTCDate() + 4 - day)
  const jan4 = new Date(Date.UTC(year, 0, 4))
  const jan4Day = jan4.getUTCDay() || 7
  jan4.setUTCDate(jan4.getUTCDate() + 4 - jan4Day)
  return Math.round((dec28.getTime() - jan4.getTime()) / 604800000)
}

function clampWeek(value: WeekValue): WeekValue {
  return { year: value.year, week: Math.min(Math.max(1, value.week), weeksInYear(value.year)) }
}

function WeekPicker({
  label = "Week",
  value,
  defaultValue,
  onValueChange,
  minYear,
  maxYear,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: WeekPickerProps & WeekPickerVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const now = new Date().getFullYear()
  const firstYear = minYear ?? now - 5
  const lastYear = maxYear ?? now + 5
  const [internal, setInternal] = React.useState<WeekValue>(
    clampWeek(defaultValue ?? { year: now, week: 1 }),
  )
  const current = clampWeek(value ?? internal)
  const weeks = Array.from({ length: weeksInYear(current.year) }, (_, i) => i + 1)
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  function select(next: WeekValue) {
    if (disabled) return
    const clamped = clampWeek(next)
    if (value === undefined) setInternal(clamped)
    onValueChange?.(clamped)
  }

  function stepWeek(delta: number) {
    let { year, week } = current
    week += delta
    if (week > weeksInYear(year)) { year += 1; week = 1 }
    if (week < 1) { year -= 1; week = weeksInYear(year) }
    select({ year, week })
  }

  function handleGridKeyDown(event: React.KeyboardEvent) {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"]
    if (!keys.includes(event.key)) return
    event.preventDefault()
    const idx = current.week - 1
    let next = idx
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(weeks.length - 1, idx + 1)
    if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, idx - 1)
    if (event.key === "Home") next = 0
    if (event.key === "End") next = weeks.length - 1
    select({ year: current.year, week: next + 1 })
    btnRefs.current[next]?.focus()
  }

  const btnClass = (active: boolean) =>
    cn(
      "inline-flex h-9 min-w-9 items-center justify-center rounded-lg px-1 font-dotmatrix text-xs outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50",
      active
        ? "bg-brand text-brand-foreground"
        : "text-muted-foreground hover:bg-accent hover:text-foreground",
    )

  return (
    <div data-slot="week-picker" className={cn(weekPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          W{String(current.week).padStart(2, "0")} / {current.year}
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label="Previous week" disabled={disabled} onClick={() => stepWeek(-1)}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50">
          <ChevronLeftIcon aria-hidden />
        </button>
        <NativeSelect
          value={String(current.year)}
          disabled={disabled}
          aria-label="Year"
          className="flex-1 [&>select]:w-full"
          onChange={(e) => select({ year: Number(e.target.value), week: current.week })}
        >
          {years.map((y) => (
            <NativeSelectOption key={y} value={String(y)}>{y}</NativeSelectOption>
          ))}
        </NativeSelect>
        <button type="button" aria-label="Next week" disabled={disabled} onClick={() => stepWeek(1)}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground outline-none transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-accent hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50">
          <ChevronRightIcon aria-hidden />
        </button>
      </div>
      <div
        role="radiogroup"
        aria-labelledby={`${groupId}-label`}
        onKeyDown={handleGridKeyDown}
        className="grid max-h-44 grid-cols-7 gap-1 overflow-y-auto pr-0.5 sm:grid-cols-9"
      >
        {weeks.map((week) => {
          const active = week === current.week
          return (
            <button
              key={week}
              ref={(el) => { btnRefs.current[week - 1] = el }}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`Week ${week} of ${current.year}`}
              tabIndex={active ? 0 : -1}
              disabled={disabled}
              onClick={() => select({ year: current.year, week })}
              className={btnClass(active)}
            >
              {week}
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { WeekPicker }
