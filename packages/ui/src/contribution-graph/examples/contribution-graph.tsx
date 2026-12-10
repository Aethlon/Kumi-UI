import { useState } from "react"
import { ContributionGraph } from "@kumi/ui/contribution-graph"
import { Button } from "@kumi/ui/button"
import type { ContributionGraphDay } from "@kumi/ui/contribution-graph"

function buildData(weeks: number): ContributionGraphDay[] {
  const end = new Date("2026-12-10T00:00:00").getTime()
  const count = weeks * 7
  return Array.from({ length: count }, (_, index) => {
    const date = new Date(end - (count - 1 - index) * 86_400_000)
    const weekend = date.getDay() === 0 || date.getDay() === 6
    const noise = Math.abs(Math.sin(index * 9.31) * 29000) % 1
    return { date, count: Math.max(0, Math.round((weekend ? noise * 3 : noise * 14) - 1)) }
  })
}

export default function ContributionGraphDemo() {
  const [weeks, setWeeks] = useState(26)
  const [readout, setReadout] = useState("Hover a cell")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <ContributionGraph
        data={buildData(weeks)}
        endDate="2026-12-10"
        onDayHover={(day) => setReadout(`${day.count} contributions`)}
        onDaySelect={(day, index) => setReadout(`Day ${index + 1}: ${day.count} contributions`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={weeks === 26 ? "default" : "outline"} onClick={() => setWeeks(26)}>
          26 weeks
        </Button>
        <Button type="button" size="sm" variant={weeks === 52 ? "default" : "outline"} onClick={() => setWeeks(52)}>
          52 weeks
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
