import { useState } from "react"

import { DatePicker } from "@/components/ui/date-picker"

export default function DatePickerDemo() {
  const [date, setDate] = useState<Date>()

  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Start date</span>
          <DatePicker value={date} onValueChange={setDate} />
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED /{" "}
          {date
            ? date
                .toLocaleDateString("en-GB", {
                  weekday: "short",
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
                .toUpperCase()
            : "—"}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Selecting a day commits the value and closes the popover
          immediately. Click the selected day again to clear it.
        </p>
      </div>
    </div>
  )
}
