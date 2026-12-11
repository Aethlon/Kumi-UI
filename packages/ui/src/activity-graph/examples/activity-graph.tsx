import * as React from "react"
import { ActivityGraph } from "@kumi/ui/activity-graph"
import { Button } from "@kumi/ui/button"

const WEEK = [42, 38, 51, 47, 63, 58, 71]
const MONTH = [42, 38, 51, 47, 63, 58, 71, 66, 59, 74, 69, 82, 77, 88]

export default function ActivityGraphDemo() {
  const [monthly, setMonthly] = React.useState(false)
  const [readout, setReadout] = React.useState("Hover a point")
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  React.useEffect(() => {
    if (typeof window === "undefined" || typeof window.matchMedia !== "function") return undefined
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    setReducedMotion(query.matches)
    const onChange = (event: MediaQueryListEvent) => setReducedMotion(event.matches)
    query.addEventListener?.("change", onChange)
    return () => query.removeEventListener?.("change", onChange)
  }, [])

  React.useEffect(() => {
    if (paused || handedOver || reducedMotion) return undefined
    const id = window.setInterval(() => setMonthly((value) => !value), 2600)
    return () => window.clearInterval(id)
  }, [paused, handedOver, reducedMotion])

  return (
    <div
      className="grid w-full max-w-xl gap-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
      }}
      onPointerDownCapture={() => setHandedOver(true)}
      onClickCapture={() => setHandedOver(true)}
    >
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
