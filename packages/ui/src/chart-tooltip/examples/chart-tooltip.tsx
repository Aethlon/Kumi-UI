import * as React from "react"

import { ChartTooltip } from "@kumi/ui/chart-tooltip"
import { Button } from "@kumi/ui/button"

const POINTS = [
  { label: "Mon 09", entries: [{ label: "Runs", value: "1,284", color: "var(--chart-1)" }, { label: "Errors", value: "42", color: "var(--chart-5)" }] },
  { label: "Tue 09", entries: [{ label: "Runs", value: "1,512", color: "var(--chart-1)" }, { label: "Errors", value: "31", color: "var(--chart-5)" }] },
  { label: "Wed 09", entries: [{ label: "Runs", value: "998", color: "var(--chart-1)" }, { label: "Errors", value: "67", color: "var(--chart-5)" }] },
] as const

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

export function ChartTooltipExample() {
  const [index, setIndex] = React.useState(1)
  const loop = useLivingLoop(() => setIndex((current) => (current + 1) % POINTS.length))
  const point = POINTS[index]
  const numericTotal = point.entries.reduce((sum, entry) => sum + Number(entry.value.replaceAll(",", "")), 0)
  return (
    <div {...loop.loopProps} className="flex w-full max-w-xl flex-col items-start gap-3">
      <div className="flex flex-wrap gap-1.5" role="group" aria-label="Chart point">
        {POINTS.map((option, optionIndex) => (
          <Button
            key={option.label}
            type="button"
            size="sm"
            variant={index === optionIndex ? "secondary" : "ghost"}
            aria-pressed={index === optionIndex}
            className="min-h-11 active:scale-[0.98]"
            onClick={() => {
              loop.handOver()
              setIndex(optionIndex)
            }}
          >
            {option.label}
          </Button>
        ))}
      </div>
      <ChartTooltip label={point.label} entries={[...point.entries]} total={numericTotal.toLocaleString()} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        POINT / {point.label.toUpperCase()}
      </p>
    </div>
  )
}

export default ChartTooltipExample
