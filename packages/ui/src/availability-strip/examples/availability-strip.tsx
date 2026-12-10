import { useState } from "react"
import { AvailabilityStrip } from "@kumi/ui/availability-strip"
import { Button } from "@kumi/ui/button"
import type { AvailabilityStripDay } from "@kumi/ui/availability-strip"

const END = "2026-12-10T00:00:00"

function buildDays(healthy: boolean): AvailabilityStripDay[] {
  const end = new Date(END).getTime()
  return Array.from({ length: 90 }, (_, index) => {
    const date = new Date(end - (89 - index) * 86_400_000)
    if (!healthy && index === 76) return { date, availability: 93.1, label: "Outage window" }
    if (!healthy && index === 77) return { date, availability: 99.2 }
    return { date, availability: healthy ? 99.95 : 99.85 + ((index * 17) % 10) / 100 }
  })
}

export default function AvailabilityStripDemo() {
  const [healthy, setHealthy] = useState(true)
  const [readout, setReadout] = useState("Hover a day")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <AvailabilityStrip
        days={buildDays(healthy)}
        endDate={END}
        onDayHover={(day) =>
          setReadout(day.availability ? `${day.availability.toFixed(2)}% available` : "No data")
        }
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={healthy ? "default" : "outline"} onClick={() => setHealthy(true)}>
          Healthy
        </Button>
        <Button type="button" size="sm" variant={!healthy ? "default" : "outline"} onClick={() => setHealthy(false)}>
          With outage
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
