import { useState } from "react"

import { DateTimePicker } from "@/components/ui/date-time-picker"

function format(date?: Date) {
  if (!date) return "—"
  const day = date
    .toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    })
    .toUpperCase()
  const time = `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`
  return `${day} · ${time}`
}

export default function DateTimePickerDemo() {
  const [value, setValue] = useState<Date | undefined>(
    new Date(2026, 11, 9, 8, 41),
  )

  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Scheduled run</span>
          <DateTimePicker value={value} onValueChange={setValue} />
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {format(value)}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Day and time edit a draft together — the header shows the
          combined value and nothing commits until Done.
        </p>
      </div>
    </div>
  )
}
