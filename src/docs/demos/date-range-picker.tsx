import { useState } from "react"

import { DateRangePicker, type DateRange } from "@/components/ui/date-range-picker"

function startOfDay(date: Date) {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

function format(date?: Date) {
  return date
    ? date
        .toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        })
        .toUpperCase()
    : "—"
}

export default function DateRangePickerDemo() {
  const [range, setRange] = useState<DateRange | undefined>(() => {
    const to = startOfDay(new Date())
    const from = new Date(to)
    from.setDate(from.getDate() - 6)
    return { from, to }
  })

  const nights =
    range?.from && range?.to
      ? Math.round(
          (startOfDay(range.to).getTime() - startOfDay(range.from).getTime()) /
            86_400_000,
        )
      : null

  return (
    <div className="w-full max-w-md rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Reporting window</span>
          <DateRangePicker value={range} onValueChange={setRange} />
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {format(range?.from)} → {format(range?.to)}
          {nights !== null ? ` · ${nights} NIGHT${nights === 1 ? "" : "S"}` : ""}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Presets on the left set the range and close at once. Picking the
          end date after the start does the same; two months show side by
          side on wider screens.
        </p>
      </div>
    </div>
  )
}
