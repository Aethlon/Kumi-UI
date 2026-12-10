import { useState } from "react"
import { ActivityGraph } from "@kumi/ui/activity-graph"
import { Button } from "@kumi/ui/button"

const WEEK = [42, 38, 51, 47, 63, 58, 71]
const MONTH = [42, 38, 51, 47, 63, 58, 71, 66, 59, 74, 69, 82, 77, 88]

export default function ActivityGraphDemo() {
  const [monthly, setMonthly] = useState(false)
  const [readout, setReadout] = useState("Hover a point")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <ActivityGraph
        title={monthly ? "Activity - 14 days" : "Activity - 7 days"}
        data={monthly ? MONTH : WEEK}
        unit="events"
        onPointHover={(point) => setReadout(`${point.label}: ${point.value} events`)}
        onPointSelect={(point) => setReadout(`Selected ${point.label}: ${point.value} events`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={!monthly ? "default" : "outline"} onClick={() => setMonthly(false)}>
          7 days
        </Button>
        <Button type="button" size="sm" variant={monthly ? "default" : "outline"} onClick={() => setMonthly(true)}>
          14 days
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
