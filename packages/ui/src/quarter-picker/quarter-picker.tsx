import * as React from "react"

import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { NativeSelect, NativeSelectOption } from "../native-select/native-select"
import { quarterPickerVariants, type QuarterPickerVariantProps } from "./quarter-picker.variants"
import type { QuarterPickerProps, QuarterValue } from "./quarter-picker.types"

const QUARTERS: Array<{ quarter: QuarterValue["quarter"]; label: string; months: string }> = [
  { quarter: 1, label: "Q1", months: "Jan – Mar" },
  { quarter: 2, label: "Q2", months: "Apr – Jun" },
  { quarter: 3, label: "Q3", months: "Jul – Sep" },
  { quarter: 4, label: "Q4", months: "Oct – Dec" },
]

function QuarterPicker({
  label = "Quarter",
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
}: QuarterPickerProps & QuarterPickerVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const now = new Date()
  const currentQuarter = (Math.floor(now.getMonth() / 3) + 1) as QuarterValue["quarter"]
  const firstYear = minYear ?? now.getFullYear() - 5
  const lastYear = maxYear ?? now.getFullYear() + 5
  const [internal, setInternal] = React.useState<QuarterValue>(
    defaultValue ?? { year: now.getFullYear(), quarter: currentQuarter },
  )
  const current = value ?? internal
  const years = Array.from({ length: lastYear - firstYear + 1 }, (_, i) => firstYear + i)
  const btnRefs = React.useRef<Array<HTMLButtonElement | null>>([])

  function select(next: QuarterValue) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  function stepQuarter(delta: number) {
    let { year } = current
    let quarter: number = current.quarter + delta
    if (quarter === 5) { year += 1; quarter = 1 }
    if (quarter === 0) { year -= 1; quarter = 4 }
    select({ year, quarter: quarter as QuarterValue["quarter"] })
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    const idx = QUARTERS.findIndex((q) => q.quarter === current.quarter)
    let next = idx
    if (event.key === "ArrowRight" || event.key === "ArrowDown") next = Math.min(3, idx + 1)
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = Math.max(0, idx - 1)
    else if (event.key === "Home") next = 0
    else if (event.key === "End") next = 3
    else return
    event.preventDefault()
    select({ year: current.year, quarter: QUARTERS[next].quarter })
    btnRefs.current[next]?.focus()
  }

  const navClass =
    "inline-flex size-8 shrink-0 touch-manipulation items-center justify-center rounded-lg text-muted-foreground outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.95] disabled:pointer-events-none disabled:opacity-50 pointer-coarse:min-h-11 pointer-coarse:min-w-11"

  return (
    <div data-slot="quarter-picker" className={cn(quarterPickerVariants({ variant, size }), className)} {...props}>
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          <span key={`${current.year}-${current.quarter}`} className="s02-list-in inline-block">
            <span>
              {current.year} · Q{current.quarter}
            </span>
          </span>
        </span>
      </div>
      <div className="flex items-center gap-1.5">
        <button type="button" aria-label="Previous quarter" disabled={disabled} onClick={() => stepQuarter(-1)} className={navClass}>
          <ChevronLeftIcon aria-hidden />
        </button>
        <NativeSelect
          value={String(current.year)}
          disabled={disabled}
          aria-label="Year"
          className="flex-1 [&>select]:w-full"
          onChange={(e) => select({ year: Number(e.target.value), quarter: current.quarter })}
        >
          {years.map((y) => (
            <NativeSelectOption key={y} value={String(y)}>{y}</NativeSelectOption>
          ))}
        </NativeSelect>
        <button type="button" aria-label="Next quarter" disabled={disabled} onClick={() => stepQuarter(1)} className={navClass}>
          <ChevronRightIcon aria-hidden />
        </button>
      </div>
      <div role="radiogroup" aria-labelledby={`${groupId}-label`} onKeyDown={handleKeyDown} className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {QUARTERS.map((q, i) => {
          const active = q.quarter === current.quarter
          return (
            <button
              key={q.quarter}
              ref={(el) => { btnRefs.current[i] = el }}
              type="button"
              role="radio"
              aria-checked={active}
              aria-label={`${q.label} ${current.year}, ${q.months}`}
              tabIndex={active ? 0 : -1}
              disabled={disabled}
              data-active={active || undefined}
              onClick={() => select({ year: current.year, quarter: q.quarter })}
              className={cn(
                "grid min-h-11 touch-manipulation content-center gap-0.5 rounded-lg px-2 py-1.5 outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50",
                active
                  ? "bg-brand text-brand-foreground"
                  : "bg-muted/40 text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:bg-accent focus-visible:text-foreground active:bg-accent",
              )}
            >
              <span className="font-dotmatrix text-sm">{q.label}</span>
              <span className={cn("text-xs font-normal", active ? "text-brand-foreground/80" : "text-muted-foreground")}>{q.months}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export { QuarterPicker }
