import * as React from "react"
import { ChevronDownIcon as CaretDown, CheckIcon as Check, ClockIcon as Clock } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { Input } from "../input/input"
import { Popover, PopoverContent, PopoverTrigger } from "../popover/popover"
import type { SchedulePresetId, ScheduleSendProps } from "./schedule-send.types"
import { scheduleSendVariants, type ScheduleSendVariantProps } from "./schedule-send.variants"

// oxlint-disable-next-line react/only-export-components -- presetDate is a public helper documented alongside the component.
export function presetDate(preset: Exclude<SchedulePresetId, "custom">, from = new Date()): Date {
  const date = new Date(from)
  if (preset === "now") return date
  date.setHours(9, 0, 0, 0)
  if (preset === "tomorrow-9am") {
    date.setDate(date.getDate() + 1)
    return date
  }
  // Next Monday (1): if today is Monday, schedule next week.
  const day = date.getDay()
  const delta = ((8 - day) % 7) || 7
  date.setDate(date.getDate() + delta)
  return date
}

function formatWhen(date: Date | null, preset: SchedulePresetId): string {
  if (preset === "now" || date === null) return "Send now"
  return date.toLocaleString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  })
}

const PRESETS: { id: SchedulePresetId; label: string }[] = [
  { id: "now", label: "Now" },
  { id: "tomorrow-9am", label: "Tomorrow · 9:00 AM" },
  { id: "monday-9am", label: "Monday · 9:00 AM" },
]

function ScheduleSend({
  value,
  defaultValue = null,
  onChange,
  label = "Schedule send",
  disabled,
  className,
  variant,
  size,
}: ScheduleSendProps & ScheduleSendVariantProps) {
  const [internal, setInternal] = React.useState<Date | null>(defaultValue)
  const [preset, setPreset] = React.useState<SchedulePresetId>("now")
  const [open, setOpen] = React.useState(false)
  const [customValue, setCustomValue] = React.useState("")
  const customId = React.useId().replace(/:/g, "")
  const selected = value !== undefined ? value : internal

  function commit(next: Date | null, nextPreset: SchedulePresetId) {
    if (value === undefined) setInternal(next)
    setPreset(nextPreset)
    onChange?.(next, nextPreset)
  }

  function pickPreset(id: SchedulePresetId) {
    if (id === "now") {
      commit(null, "now")
    } else if (id !== "custom") {
      commit(presetDate(id), id)
    }
    setOpen(false)
  }

  function applyCustom() {
    if (!customValue) return
    const date = new Date(customValue)
    if (Number.isNaN(date.getTime())) return
    commit(date, "custom")
    setOpen(false)
  }

  return (
    <div data-slot="schedule-send" className={cn("inline-flex min-w-0", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <button
              type="button"
              disabled={disabled}
              aria-label={`${label}: ${formatWhen(selected, preset)}`}
              className={scheduleSendVariants({ variant, size })}
            />
          }
        >
          <Clock size={15} weight="light" aria-hidden />
          <span className="truncate">{formatWhen(selected, preset)}</span>
          <CaretDown size={13} weight="light" aria-hidden />
        </PopoverTrigger>
        <PopoverContent align="start" side="bottom" className="w-72 max-w-[calc(100vw-1.5rem)]">
          <p className="text-sm font-normal text-foreground">{label}</p>
          <div className="s02-list-in flex flex-col gap-1" role="group" aria-label="Send time presets">
            {PRESETS.map((option) => {
              const active = preset === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => pickPreset(option.id)}
                  className={cn(
                    "flex min-h-9 items-center justify-between gap-2 rounded-lg px-2.5 text-left text-sm font-normal transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:transition-none max-sm:min-h-11",
                    active
                      ? "bg-accent text-foreground"
                      : "text-muted-foreground hover:bg-accent/80 hover:text-foreground",
                  )}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {active ? (
                      <Check
                        size={13}
                        weight="light"
                        aria-hidden
                        className="s02-check-pop shrink-0 text-brand motion-reduce:animate-none"
                      />
                    ) : (
                      <span aria-hidden className="size-[13px] shrink-0" />
                    )}
                    <span className="truncate">{option.label}</span>
                  </span>
                  <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {option.id === "now"
                      ? "immediate"
                      : option.id === "custom"
                        ? ""
                        : presetDate(option.id).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-col gap-1.5 border-t border-border/35 pt-2">
            <label htmlFor={`schedule-custom-${customId}`} className="text-sm font-normal">
              Custom date &amp; time
            </label>
            <Input
              id={`schedule-custom-${customId}`}
              type="datetime-local"
              value={customValue}
              onChange={(event) => setCustomValue(event.target.value)}
            />
            <div className="flex items-center justify-end gap-1.5">
              <Button type="button" size="sm" variant="ghost" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button
                type="button"
                size="sm"
                disabled={!customValue}
                aria-pressed={preset === "custom"}
                onClick={applyCustom}
              >
                Use custom time
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  )
}

export { ScheduleSend }
