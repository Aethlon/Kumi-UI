import * as React from "react"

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

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function ContributionGraphDemo() {
  const [weeks, setWeeks] = React.useState(26)
  const [readout, setReadout] = React.useState("Hover a cell")
  const loop = useLivingLoop(() => setWeeks((current) => (current === 26 ? 52 : 26)))

  return (
    <div {...loop.loopProps} className="grid w-full max-w-xl gap-3">
      <ContributionGraph
        data={buildData(weeks)}
        endDate="2026-12-10"
        onDayHover={(day) => setReadout(`${day.count} contributions`)}
        onDaySelect={(day, index) => setReadout(`Day ${index + 1}: ${day.count} contributions`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={weeks === 26 ? "default" : "outline"}
          className="min-h-11 active:scale-[0.98]"
          onClick={() => {
            loop.handOver()
            setWeeks(26)
          }}
        >
          26 weeks
        </Button>
        <Button
          type="button"
          size="sm"
          variant={weeks === 52 ? "default" : "outline"}
          className="min-h-11 active:scale-[0.98]"
          onClick={() => {
            loop.handOver()
            setWeeks(52)
          }}
        >
          52 weeks
        </Button>
        <p
          key={readout}
          aria-live="polite"
          className="s02-overlay-in font-dotmatrix text-xs text-muted-foreground uppercase motion-reduce:animate-none"
        >
          {readout}
        </p>
      </div>
    </div>
  )
}
