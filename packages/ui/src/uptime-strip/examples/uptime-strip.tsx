import { useState } from "react"
import { UptimeStrip } from "@kumi/ui/uptime-strip"
import { Button } from "@kumi/ui/button"
import type { UptimeStripDay } from "@kumi/ui/uptime-strip"

const END = "2026-12-10T00:00:00"

function buildDays(count: number): UptimeStripDay[] {
  const end = new Date(END).getTime()
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end - (count - 1 - index) * 86_400_000)
    if (index === count - 9) return { date, status: "down" as const, uptime: 91.2, label: "INC-241" }
    if (index === count - 8) return { date, status: "degraded" as const, uptime: 98.4 }
    if (index === 12) return { date, status: "maintenance" as const, uptime: 100 }
    return { date, status: "up" as const, uptime: 99.9 + ((index * 13) % 10) / 100 }
  })
}

export default function UptimeStripDemo() {
  const [count, setCount] = useState<90 | 30>(90)
  const [readout, setReadout] = useState("Hover a day")
  const days = buildDays(count)

  return (
    <div className="grid w-full max-w-xl gap-3">
      <UptimeStrip
        days={days}
        endDate={END}
        service="api"
        onDayHover={(day) => setReadout(`${day.status} - ${day.uptime ? `${day.uptime.toFixed(2)}%` : "no data"}`)}
        onDaySelect={(day, index) => setReadout(`Selected day ${index + 1}: ${day.status}`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={count === 90 ? "default" : "outline"} onClick={() => setCount(90)}>
          90 days
        </Button>
        <Button type="button" size="sm" variant={count === 30 ? "default" : "outline"} onClick={() => setCount(30)}>
          30 days
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
