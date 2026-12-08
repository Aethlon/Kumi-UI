import { useState } from "react"

import { Calendar } from "@/components/ui/calendar"

export default function CalendarDemo() {
  const [date, setDate] = useState<Date>()

  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <Calendar mode="single" selected={date} onSelect={setDate} />
        <p className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED /{" "}
          {date
            ? date
                .toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()
            : "—"}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          The inline primitive: 32px cells, a today dot, and a brand fill
          on the selected day. Popover pickers build on this grid.
        </p>
      </div>
    </div>
  )
}
