import { useState } from "react"
import { CalendarHeatmap } from "@kumi/ui/calendar-heatmap"
import { Button } from "@kumi/ui/button"
import { ChevronLeftIcon, ChevronRightIcon } from "@kumi/icons"

function buildData(year: number, monthIndex: number) {
  const days = new Date(year, monthIndex + 1, 0).getDate()
  return Array.from({ length: days }, (_, index) => {
    const value = Math.round(Math.abs(Math.sin((index + 1) * 2.7)) * 12)
    return {
      date: `${year}-${String(monthIndex + 1).padStart(2, "0")}-${String(index + 1).padStart(2, "0")}`,
      value: index % 7 === 6 ? 0 : value,
    }
  })
}

export default function CalendarHeatmapDemo() {
  const [offset, setOffset] = useState(0)
  const [readout, setReadout] = useState("Hover a day")
  const base = new Date(2026, 11, 1)
  const shown = new Date(base.getFullYear(), base.getMonth() + offset, 1)

  return (
    <div className="grid w-full max-w-md gap-3">
      <CalendarHeatmap
        month={shown}
        data={buildData(shown.getFullYear(), shown.getMonth())}
        unit="events"
        onCellHover={(cell) => setReadout(cell ? `${cell.value} events` : "No events that day")}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant="outline" aria-label="Previous month" onClick={() => setOffset((value) => value - 1)}>
          <ChevronLeftIcon size={16} aria-hidden />
          Prev
        </Button>
        <Button type="button" size="sm" variant="outline" aria-label="Next month" onClick={() => setOffset((value) => value + 1)}>
          Next
          <ChevronRightIcon size={16} aria-hidden />
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
