import { useState } from "react"
import { StatusStrip } from "@kumi/ui/status-strip"
import { Button } from "@kumi/ui/button"
import type { StatusStripDay } from "@kumi/ui/status-strip"

const END = "2026-12-10T00:00:00"
const SERVICES = ["api", "cdn", "database"] as const

function buildDays(service: string): StatusStripDay[] {
  const end = new Date(END).getTime()
  const dip = service === "database" ? 69 : service === "cdn" ? 82 : 74
  return Array.from({ length: 90 }, (_, index) => {
    const date = new Date(end - (89 - index) * 86_400_000)
    if (index === dip) return { date, status: "outage" as const, incidents: 2, label: `${service.toUpperCase()}-INC` }
    if (index === dip + 1) return { date, status: "degraded" as const, incidents: 1 }
    return { date, status: "operational" as const, incidents: 0 }
  })
}

export default function StatusStripDemo() {
  const [service, setService] = useState<(typeof SERVICES)[number]>("api")
  const [readout, setReadout] = useState("Hover a day")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <StatusStrip
        title={`Status - ${service}`}
        days={buildDays(service)}
        endDate={END}
        onDayHover={(day) => setReadout(`${day.status}${day.incidents ? ` - ${day.incidents} incidents` : ""}`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        {SERVICES.map((name) => (
          <Button
            key={name}
            type="button"
            size="sm"
            variant={service === name ? "default" : "outline"}
            onClick={() => setService(name)}
          >
            {name}
          </Button>
        ))}
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
