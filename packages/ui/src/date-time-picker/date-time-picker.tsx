import * as React from "react"
import { Calendar as CalendarIcon } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { Calendar } from "../calendar/calendar"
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
 * DateTimePicker — single-date grid plus an hour/minute row. Unlike
 * DatePicker nothing commits while the popover is open: day and time
 * edits land in a draft (shown combined in the header) and only Done
 * commits and closes. Escape / outside click discards the draft.
 */

const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, "0"))
const MINUTES = Array.from({ length: 60 }, (_, i) =>
  String(i).padStart(2, "0"),
)

function pad(value: number) {
  return String(value).padStart(2, "0")
}

function formatDateTime(date: Date) {
  const day = date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
  return `${day} · ${pad(date.getHours())}:${pad(date.getMinutes())}`
}

function DateTimePicker(props: {
  value?: Date
  defaultValue?: Date
  onValueChange?: (date: Date | undefined) => void
  placeholder?: string
  className?: string
}) {
  const { placeholder = "SELECT DATE + TIME", className } = props
  const isControlled = "value" in props
  const [internal, setInternal] = React.useState<Date | undefined>(
    props.defaultValue,
  )
  const [open, setOpen] = React.useState(false)
  const [draftDay, setDraftDay] = React.useState<Date | undefined>(undefined)
  const [draftHour, setDraftHour] = React.useState("09")
  const [draftMinute, setDraftMinute] = React.useState("00")
  const current = isControlled ? props.value : internal

  React.useEffect(() => {
    if (open) {
      const base = current ?? new Date()
      setDraftDay(current)
      setDraftHour(pad(base.getHours()))
      setDraftMinute(pad(base.getMinutes()))
    }
    // Only re-sync when the popover opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function commit(date: Date | undefined) {
    if (!isControlled) setInternal(date)
    props.onValueChange?.(date)
  }

  const headerValue = draftDay
    ? (() => {
        const next = new Date(draftDay)
        next.setHours(Number(draftHour), Number(draftMinute), 0, 0)
        return next
      })()
    : null

  function done() {
    const base = draftDay ?? new Date()
    const next = new Date(base)
    next.setHours(Number(draftHour), Number(draftMinute), 0, 0)
    commit(next)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn("min-h-11 gap-2 sm:min-h-8", className)}
            aria-label="Select date and time"
          />
        }
      >
        <CalendarIcon size={16} weight="light" aria-hidden />
        <span
          key={current ? current.toISOString() : "none"}
          className={cn(
            "s02-pop-in font-dotmatrix text-xs",
            current ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {current ? formatDateTime(current) : placeholder}
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="data-open:s02-menu-in data-closed:s02-menu-out w-auto max-w-[calc(100vw-1.5rem)] p-0 motion-reduce:animate-none">
        <div className="px-3.5 pt-3">
          <p className="text-micro">Date &amp; time</p>
          <p
            key={headerValue ? headerValue.toISOString() : `today-${draftHour}:${draftMinute}`}
            className="s02-pop-in mt-1.5 flex items-center gap-1.5 font-dotmatrix text-sm text-foreground"
          >
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
            {headerValue
              ? formatDateTime(headerValue).toUpperCase()
              : `TODAY · ${draftHour}:${draftMinute}`}
          </p>
        </div>
        <Calendar
          mode="single"
          selected={draftDay}
          onSelect={(date) => setDraftDay(date)}
          defaultMonth={draftDay ?? current ?? new Date()}
        />
        <div className="flex items-center gap-2 border-t border-border/30 px-3 py-2.5">
          <NativeSelect
            value={draftHour}
            onChange={(event) => setDraftHour(event.target.value)}
            aria-label="Hour"
            className="min-h-11 w-20 sm:min-h-9"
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
            className="min-h-11 w-20 sm:min-h-9"
          >
            {MINUTES.map((minute) => (
              <NativeSelectOption key={minute} value={minute}>
                {minute}
              </NativeSelectOption>
            ))}
          </NativeSelect>
          <Button size="sm" className="ml-auto min-h-11 sm:min-h-8" onClick={done}>
            Done
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DateTimePicker }
