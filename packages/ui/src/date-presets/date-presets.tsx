import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { datePresetsVariants, type DatePresetsVariantProps } from "./date-presets.variants"
import type { DatePresetsProps, DatePresetSelection } from "./date-presets.types"

function startOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate())
}

function endOfDay(d: Date) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59, 999)
}

function addDays(d: Date, days: number) {
  const next = new Date(d)
  next.setDate(next.getDate() + days)
  return next
}

function buildPresets(reference: Date): DatePresetSelection[] {
  const today = startOfDay(reference)
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1)
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0)
  const yearStart = new Date(today.getFullYear(), 0, 1)
  return [
    { id: "today", label: "Today", start: today, end: endOfDay(today) },
    { id: "yesterday", label: "Yesterday", start: endOfDay(addDays(today, -1)), end: endOfDay(addDays(today, -1)) },
    { id: "last-7-days", label: "Last 7 days", start: addDays(today, -6), end: endOfDay(today) },
    { id: "last-30-days", label: "Last 30 days", start: addDays(today, -29), end: endOfDay(today) },
    { id: "this-month", label: "This month", start: monthStart, end: endOfDay(monthEnd) },
    { id: "year-to-date", label: "Year to date", start: yearStart, end: endOfDay(today) },
  ].map((preset) => ({
    ...preset,
    start: preset.id === "yesterday" ? startOfDay(preset.start) : preset.start,
  }))
}

const formatter = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" })

function DatePresets({
  id, label = "Period", value, defaultValue = "", referenceDate,
  onValueChange, onChange, disabled, className, variant, size,
}: DatePresetsProps & DatePresetsVariantProps) {
  const presets = React.useMemo(
    () => buildPresets(referenceDate ?? new Date()),
    [referenceDate],
  )
  const [internal, setInternal] = React.useState(defaultValue)
  const current = value ?? internal
  const selected = presets.find((p) => p.id === current)
  return (
    <div id={id} data-slot="date-presets" className={cn(datePresetsVariants({ variant, size }), className)}>
      <span className="text-sm font-normal text-foreground">{label}</span>
      <div role="group" aria-label={label} className="flex flex-wrap gap-1.5">
        {presets.map((preset) => {
          const isSelected = preset.id === current
          return (
            <Button
              key={preset.id}
              type="button"
              size="sm"
              variant={isSelected ? "secondary" : "ghost"}
              aria-pressed={isSelected}
              disabled={disabled}
              onClick={() => {
                if (value === undefined) setInternal(preset.id)
                onValueChange?.(preset)
                onChange?.(preset)
              }}
              className={cn("rounded-full px-3", isSelected && "bg-brand/10 text-brand ring-1 ring-brand/40 hover:bg-brand/10")}
            >
              {preset.label}
            </Button>
          )
        })}
      </div>
      {selected ? (
        <p role="status" className="font-dotmatrix text-xs text-muted-foreground">
          {formatter.format(selected.start).toUpperCase()} – {formatter.format(selected.end).toUpperCase()}
        </p>
      ) : null}
    </div>
  )
}

export { DatePresets }
