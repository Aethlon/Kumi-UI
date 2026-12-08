import { useState } from "react"

import { TimePicker } from "@/components/ui/time-picker"

export default function TimePickerDemo() {
  const [value, setValue] = useState("08:41")

  return (
    <div className="w-full max-w-sm rounded-2xl bg-card p-6 shadow-[var(--shadow-card)]">
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-col gap-1.5">
          <span className="text-micro">Start time</span>
          <TimePicker value={value} onValueChange={setValue} />
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {value}
        </p>
        <p className="text-sm font-normal text-muted-foreground">
          Hour and minute selects with quick presets — the value only
          commits when you press Select.
        </p>
      </div>
    </div>
  )
}
