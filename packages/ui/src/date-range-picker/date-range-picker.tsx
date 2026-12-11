import * as React from "react"
import { Calendar as CalendarIcon } from "@phosphor-icons/react"

import { Button } from "../button/button"
import { Calendar } from "../calendar/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../popover/popover"
import { cn } from "@kumi/utils"

/*
 * DateRangePicker — the rich sibling of DatePicker. A presets column
 * sits left of a two-month grid (single month below `sm`); picking the
 * end date after the start commits and CLOSES, as does any preset.
 * The footer summarises the draft in mono ("N NIGHTS") with Clear/Done
 * for partial selections. Hovering after the start previews the range.
 */

interface DateRange {
  from?: Date
  to?: Date
}

function startOfDay(date: Date) {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

function addDays(date: Date, days: number) {
  const next = startOfDay(date)
  next.setDate(next.getDate() + days)
  return next
}

function formatDay(date: Date, withYear = false) {
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    ...(withYear ? { year: "numeric" as const } : {}),
  })
}

function sameRange(a: DateRange | undefined, b: DateRange) {
  return (
    !!a?.from &&
    !!a?.to &&
    a.from.getTime() === b.from?.getTime() &&
    a.to.getTime() === b.to?.getTime()
  )
}

function useMediaQuery(query: string) {
  const [matches, setMatches] = React.useState(() =>
    typeof window !== "undefined" ? window.matchMedia(query).matches : false,
  )
  React.useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setMatches(media.matches)
    onChange()
    media.addEventListener("change", onChange)
    return () => media.removeEventListener("change", onChange)
  }, [query])
  return matches
}

function DateRangePicker(props: {
  value?: DateRange
  defaultValue?: DateRange
  onValueChange?: (range: DateRange | undefined) => void
  placeholder?: string
  className?: string
}) {
  const { placeholder = "SELECT RANGE", className } = props
  const isControlled = "value" in props
  const [internal, setInternal] = React.useState<DateRange | undefined>(
    props.defaultValue,
  )
  const [open, setOpen] = React.useState(false)
  const [draft, setDraft] = React.useState<DateRange | undefined>(undefined)
  const [hoveredDay, setHoveredDay] = React.useState<Date | undefined>(undefined)
  const current = isControlled ? props.value : internal
  const isWide = useMediaQuery("(min-width: 640px)")

  // Each open starts from the committed value, so Escape / outside
  // click discards an unfinished draft instead of leaving it behind.
  React.useEffect(() => {
    if (open) setDraft(current)
    // Only re-sync when the popover opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  function commit(range: DateRange | undefined) {
    if (!isControlled) setInternal(range)
    props.onValueChange?.(range)
  }

  function handleSelect(range: DateRange | undefined) {
    setHoveredDay(undefined)
    if (!range?.from) {
      // Clicking the selected start again restarts the draft.
      setDraft(undefined)
      return
    }
    // react-day-picker reports a first click from an empty draft as a
    // single-day range ({ from: day, to: day }). Treat that as picking
    // the START and stay open — unless we are already awaiting an end
    // on that same day, which confirms a single-day range.
    const isSingleDay =
      !!range.to && startOfDay(range.from).getTime() === startOfDay(range.to).getTime()
    const awaitingEnd = !!draft?.from && !draft.to
    if (isSingleDay && !awaitingEnd) {
      setDraft({ from: range.from, to: undefined })
      return
    }
    setDraft(range)
    if (range.to) {
      commit({ from: range.from, to: range.to })
      setOpen(false)
    }
  }

  function applyPreset(range: DateRange) {
    setDraft(range)
    commit(range)
    setOpen(false)
  }

  function clear() {
    setDraft(undefined)
    commit(undefined)
  }

  function done() {
    commit(draft?.from ? { from: draft.from, to: draft.to } : undefined)
    setOpen(false)
  }

  const now = new Date()
  const presets: { label: string; range: DateRange }[] = [
    { label: "Today", range: { from: now, to: now } },
    { label: "Yesterday", range: { from: addDays(now, -1), to: addDays(now, -1) } },
    { label: "Last 7 days", range: { from: addDays(now, -6), to: now } },
    { label: "Last 30 days", range: { from: addDays(now, -29), to: now } },
    {
      label: "This month",
      range: {
        from: new Date(now.getFullYear(), now.getMonth(), 1),
        to: new Date(now.getFullYear(), now.getMonth() + 1, 0),
      },
    },
    {
      label: "Last month",
      range: {
        from: new Date(now.getFullYear(), now.getMonth() - 1, 1),
        to: new Date(now.getFullYear(), now.getMonth(), 0),
      },
    },
  ]

  const nights =
    draft?.from && draft?.to
      ? Math.round(
          (startOfDay(draft.to).getTime() - startOfDay(draft.from).getTime()) /
            86_400_000,
        )
      : null

  // Hover preview: while awaiting an end date, days between the start
  // and the hovered/focused day preview as range middle (see the
  // `range_preview` modifier below) and the footer counts those nights.
  const awaitingEnd = !!draft?.from && !draft.to
  const previewFrom = draft?.from && !draft.to ? draft.from : undefined
  const previewNights =
    previewFrom &&
    hoveredDay &&
    startOfDay(hoveredDay).getTime() !== startOfDay(previewFrom).getTime()
      ? Math.abs(
          Math.round(
            (startOfDay(hoveredDay).getTime() -
              startOfDay(previewFrom).getTime()) /
              86_400_000,
          ),
        )
      : null

  function inPreviewRange(date: Date) {
    if (!awaitingEnd || !hoveredDay || !draft?.from) return false
    const time = startOfDay(date).getTime()
    const start = startOfDay(draft.from).getTime()
    const end = startOfDay(hoveredDay).getTime()
    return time > Math.min(start, end) && time < Math.max(start, end)
  }

  const summary = nights !== null
    ? `${nights} ${nights === 1 ? "NIGHT" : "NIGHTS"}`
    : previewNights !== null
      ? `${previewNights} ${previewNights === 1 ? "NIGHT" : "NIGHTS"}`
      : draft?.from
        ? "SELECT END DATE"
        : "SELECT START DATE"

  const label = current?.from
    ? `${formatDay(current.from, current.to ? current.from.getFullYear() !== current.to.getFullYear() : false)}${current.to ? ` → ${formatDay(current.to, current.from.getFullYear() !== current.to.getFullYear())}` : ""}`
    : placeholder

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            className={cn("min-h-11 gap-2 sm:min-h-8", className)}
            aria-label="Select date range"
          />
        }
      >
        <CalendarIcon size={16} weight="light" aria-hidden />
        <span
          key={label}
          className={cn(
            "s02-pop-in font-dotmatrix text-xs",
            current?.from ? "text-foreground" : "text-muted-foreground",
          )}
        >
          {label}
        </span>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="data-open:s02-menu-in data-closed:s02-menu-out w-auto max-w-[calc(100vw-1.5rem)] p-0 motion-reduce:animate-none">
        <div className="flex flex-col sm:flex-row">
          <div className="flex flex-row flex-wrap items-center gap-1 border-b border-border/30 p-2 sm:w-44 sm:flex-col sm:flex-nowrap sm:items-stretch sm:border-r sm:border-b-0 sm:p-2.5">
            <p className="text-micro hidden px-2 pt-1 pb-1.5 sm:block">
              Presets
            </p>
            {presets.map((preset) => (
              <Button
                key={preset.label}
                variant="ghost"
                size="sm"
                aria-pressed={sameRange(draft, preset.range)}
                className={cn(
                  "min-h-11 justify-start transition-[background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8",
                  sameRange(draft, preset.range) &&
                    "bg-brand/10 text-foreground hover:bg-brand/10",
                )}
                onClick={() => applyPreset(preset.range)}
              >
                {sameRange(draft, preset.range) ? (
                  <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
                ) : null}
                {preset.label}
              </Button>
            ))}
          </div>
          <Calendar
            mode="range"
            numberOfMonths={isWide ? 2 : 1}
            selected={
              draft?.from ? { from: draft.from, to: draft.to } : undefined
            }
            onSelect={handleSelect}
            modifiers={{ range_preview: inPreviewRange }}
            modifiersClassNames={{
              range_preview:
                "bg-brand/10 [&>button]:rounded-none! [&>button]:bg-transparent! [&>button]:text-foreground!",
            }}
            onDayMouseEnter={(date) => {
              if (awaitingEnd) setHoveredDay(date)
            }}
            onDayFocus={(date) => {
              if (awaitingEnd) setHoveredDay(date)
            }}
            onDayMouseLeave={() => setHoveredDay(undefined)}
            defaultMonth={draft?.from ?? current?.from ?? new Date()}
          />
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-border/30 px-3 py-2">
          <span
            key={summary}
            className="s02-pop-in inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground"
          >
            <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
            {summary}
          </span>
          <div className="flex items-center gap-1">
            {draft?.from ? (
              <Button variant="ghost" size="sm" className="min-h-11 sm:min-h-8" onClick={clear}>
                Clear
              </Button>
            ) : null}
            <Button size="sm" className="min-h-11 sm:min-h-8" onClick={done}>
              Done
            </Button>
          </div>
        </div>
      </PopoverContent>
    </Popover>
  )
}

export { DateRangePicker }
export type { DateRange }
