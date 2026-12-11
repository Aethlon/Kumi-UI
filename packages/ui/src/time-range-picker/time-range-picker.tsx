import * as React from "react"

import { cn } from "@kumi/utils"

import { NativeSelect, NativeSelectOption } from "../native-select/native-select"
import { timeRangePickerVariants, type TimeRangePickerVariantProps } from "./time-range-picker.variants"
import type { TimeRangePickerProps, TimeRangeValue } from "./time-range-picker.types"

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"))
const MINUTES = Array.from({ length: 6 }, (_, i) => String(i * 10).padStart(2, "0"))

function toMinutes(t: string): number {
  const [h = 0, m = 0] = t.split(":").map(Number)
  return h * 60 + m
}

function formatSpan(totalMinutes: number): string {
  const h = Math.floor(totalMinutes / 60)
  const m = totalMinutes % 60
  return h > 0 ? `${h}h ${m}m` : `${m}m`
}

function TimeField({
  label,
  value,
  disabled,
  invalid = false,
  onChange,
}: {
  label: string
  value: string
  disabled?: boolean
  invalid?: boolean
  onChange: (next: string) => void
}) {
  const [hour = "00", minute = "00"] = value.split(":")
  return (
    <div className="flex min-w-0 flex-1 items-center gap-1" role="group" aria-label={label}>
      <NativeSelect
        value={hour}
        disabled={disabled}
        aria-label={`${label} hour`}
        aria-invalid={invalid || undefined}
        className="min-h-11 min-w-0 flex-1 touch-manipulation [&>select]:min-h-11 [&>select]:w-full sm:min-h-9 sm:[&>select]:min-h-9"
        onChange={(e) => onChange(`${e.target.value}:${minute}`)}
      >
        {HOURS.map((h) => (
          <NativeSelectOption key={h} value={h}>{h}</NativeSelectOption>
        ))}
      </NativeSelect>
      <span aria-hidden className="font-dotmatrix text-muted-foreground">:</span>
      <NativeSelect
        value={MINUTES.includes(minute) ? minute : "00"}
        disabled={disabled}
        aria-label={`${label} minute`}
        aria-invalid={invalid || undefined}
        className="min-h-11 min-w-0 flex-1 touch-manipulation [&>select]:min-h-11 [&>select]:w-full sm:min-h-9 sm:[&>select]:min-h-9"
        onChange={(e) => onChange(`${hour}:${e.target.value}`)}
      >
        {MINUTES.map((m) => (
          <NativeSelectOption key={m} value={m}>{m}</NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  )
}

function TimeRangePicker({
  label = "Time range",
  startLabel = "Start time",
  endLabel = "End time",
  value,
  defaultValue,
  onValueChange,
  disabled = false,
  variant,
  size,
  className,
  id,
  ...props
}: TimeRangePickerProps & TimeRangePickerVariantProps) {
  const generatedId = React.useId()
  const groupId = id ?? generatedId
  const [internal, setInternal] = React.useState<TimeRangeValue>(defaultValue ?? { start: "09:00", end: "17:00" })
  const current = value ?? internal
  const span = toMinutes(current.end) - toMinutes(current.start)
  const invalid = span <= 0

  function emit(next: TimeRangeValue) {
    if (disabled) return
    if (value === undefined) setInternal(next)
    onValueChange?.(next)
  }

  return (
    <div
      data-slot="time-range-picker"
      data-invalid={invalid || undefined}
      data-span-minutes={invalid ? undefined : span}
      className={cn(timeRangePickerVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-2">
        <span id={`${groupId}-label`} className="text-xs font-normal text-muted-foreground">{label}</span>
        <span
          aria-live="polite"
          data-slot="time-range-picker-readout"
          data-invalid={invalid || undefined}
          className={cn("inline-flex items-center gap-1.5 font-dotmatrix text-xs", invalid ? "text-destructive" : "text-muted-foreground")}
        >
          <span
            aria-hidden
            className={cn(
              "size-1.5 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              invalid ? "bg-rx-rose" : "bg-rx-emerald",
            )}
          />
          {current.start} – {current.end}{invalid ? "" : ` · ${formatSpan(span)}`}
        </span>
      </div>
      <div className="flex flex-wrap items-start gap-2" role="radiogroup" aria-labelledby={`${groupId}-label`}>
        <div className="grid min-w-36 flex-1 gap-1">
          <span className="text-xs font-normal text-muted-foreground">{startLabel}</span>
          <TimeField label={startLabel} value={current.start} disabled={disabled} onChange={(start) => emit({ ...current, start })} />
        </div>
        <span aria-hidden className="pt-6 font-dotmatrix text-xs text-muted-foreground">→</span>
        <div className="grid min-w-36 flex-1 gap-1">
          <span className="text-xs font-normal text-muted-foreground">{endLabel}</span>
          <TimeField label={endLabel} value={current.end} disabled={disabled} invalid={invalid} onChange={(end) => emit({ ...current, end })} />
        </div>
      </div>
      <div
        data-slot="time-range-picker-message"
        data-state={invalid ? "error" : "hidden"}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          invalid ? "opacity-100" : "opacity-0",
        )}
        style={{ gridTemplateRows: invalid ? "1fr" : "0fr" }}
      >
        <div className="min-h-0 overflow-hidden">
          {invalid ? (
            <p role="alert" className="s02-pop-in text-xs font-normal text-destructive" style={{ animationDuration: "200ms" }}>
              End time must be after start time.
            </p>
          ) : null}
        </div>
      </div>
    </div>
  )
}

export { TimeRangePicker }
