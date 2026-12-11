import * as React from "react"
import { ClockIcon as Clock } from "@kumi/icons"

import { Button } from "../button/button"
import {
  NativeSelect,
  NativeSelectOption,
} from "../native-select/native-select"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { cn } from "@kumi/utils"

/*
 * TimePicker — the compact sibling for time-only fields. Hour/minute
 * selects edit a draft (preset chips set it quickly); Select commits
 * and closes, Cancel / Escape / outside click discards it.
 */

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"))
const MINUTES = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0"),
)

const PRESETS = [
  { label: "Morning", value: "09:00" },
  { label: "Midday", value: "12:30" },
  { label: "Evening", value: "18:30" },
]

function TimePicker(props: {
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  className?: string
}) {
  const { className } = props
  const isControlled = "value" in props
  const [internal, setInternal] = React.useState(props.defaultValue ?? "09:30")
  const [open, setOpen] = React.useState(false)
  const current = (isControlled ? props.value : internal) ?? props.defaultValue ?? "09:30"
  const [draftHour, setDraftHour] = React.useState("09")
  const [draftMinute, setDraftMinute] = React.useState("30")

  React.useEffect(() => {
    if (open) {
      const [hour = "09", minute = "30"] = current.split(":")
      setDraftHour(hour)
      setDraftMinute(minute)
    }
    // Only re-sync when the popover opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function commit(nextHour: string, nextMinute: string) {
    const next = `${nextHour}:${nextMinute}`
    if (!isControlled) setInternal(next)
    props.onValueChange?.(next)
  }

  function applyPreset(value: string) {
    const [hour = "09", minute = "00"] = value.split(":")
    setDraftHour(hour)
    setDraftMinute(minute)
  }

  function handleSelect() {
    commit(draftHour, draftMinute)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            data-slot="time-picker-trigger"
            data-value={current}
            className={cn("min-h-11 touch-manipulation gap-2 transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9", className)}
            aria-label="Select time"
          />
        }
      >
        <Clock size={16} weight="light" />
        <span className="font-dotmatrix text-xs text-foreground">{current}</span>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="w-auto min-w-60 p-3">
        <p className="text-micro">Time</p>
        <p data-slot="time-picker-draft" data-draft={`${draftHour}:${draftMinute}`} className="font-dotmatrix text-base text-foreground">
          <span key={`${draftHour}:${draftMinute}`} className="s02-pop-in inline-block" style={{ animationDuration: "200ms" }}>
            {draftHour}:{draftMinute}
          </span>
        </p>
        <div className="flex items-center gap-2">
          <NativeSelect
            value={draftHour}
            onChange={(event) => setDraftHour(event.target.value)}
            aria-label="Hour"
            className="flex-1"
          >
            {HOURS.map((hour) => (
              <NativeSelectOption key={hour} value={hour}>
                {hour}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <span className="font-dotmatrix text-muted-foreground">:</span>
          <NativeSelect
            value={draftMinute}
            onChange={(event) => setDraftMinute(event.target.value)}
            aria-label="Minute"
            className="flex-1"
          >
            {MINUTES.map((minute) => (
              <NativeSelectOption key={minute} value={minute}>
                {minute}
              </NativeSelectOption>
            ))}
          </NativeSelect>
        </div>
        <div className="flex flex-wrap gap-1">
          {PRESETS.map((preset) => (
            <Button
              key={preset.value}
              variant="ghost"
              size="sm"
              aria-pressed={`${draftHour}:${draftMinute}` === preset.value}
              className={cn(
                "min-h-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8",
                `${draftHour}:${draftMinute}` === preset.value &&
                  "bg-brand/10 text-foreground hover:bg-brand/10",
              )}
              onClick={() => applyPreset(preset.value)}
            >
              {`${draftHour}:${draftMinute}` === preset.value ? (
                <span aria-hidden className="size-1.5 rounded-full bg-brand" />
              ) : null}
              {preset.label}
            </Button>
          ))}
        </div>
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="min-h-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8"
            onClick={() => setOpen(false)}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            className="min-h-11 touch-manipulation transition-[transform,background-color,color] duration-[120ms] ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8"
            onClick={handleSelect}
          >
            Select
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { TimePicker }
