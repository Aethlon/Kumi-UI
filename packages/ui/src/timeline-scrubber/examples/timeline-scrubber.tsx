import * as React from "react"

import { TimelineScrubber } from "@kumi/ui/timeline-scrubber"
import type { TimelineMarker } from "@kumi/ui/timeline-scrubber"

const MARKERS: TimelineMarker[] = [
  { value: 8, label: "Cache warmed", tone: "emerald" },
  { value: 26, label: "Deploy started", tone: "brand" },
  { value: 47, label: "Deploy live", tone: "emerald" },
  { value: 68, label: "Error spike", tone: "rose" },
  { value: 86, label: "Rollback complete", tone: "amber" },
]

const STAGES = [26, 47, 68, 86, 8]

function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
}

/* Living preview: a calm autoplay walks the playhead from event to event.
   It pauses on hover/focus, hands over permanently on the first scrub, play,
   or keyboard step, and stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const [paused, setPaused] = React.useState(false)
  const [handedOver, setHandedOver] = React.useState(false)
  const stepRef = React.useRef(step)
  stepRef.current = step

  React.useEffect(() => {
    if (paused || handedOver || prefersReducedMotion()) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, handedOver, intervalMs])

  const loopProps = {
    "data-autoplay": handedOver ? "handed-over" : paused ? "paused" : prefersReducedMotion() ? "static" : "on",
    onMouseEnter: () => setPaused(true),
    onMouseLeave: () => setPaused(false),
    onFocus: () => setPaused(true),
    onBlur: (event: React.FocusEvent) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
    },
    onPointerDownCapture: () => setHandedOver(true),
  }
  return { loopProps, handOver: () => setHandedOver(true) }
}

function TimelineScrubberExample() {
  const [index, setIndex] = React.useState(0)
  const [value, setValue] = React.useState(STAGES[0])
  const { loopProps, handOver } = useLivingLoop(() => {
    const next = (index + 1) % STAGES.length
    setIndex(next)
    setValue(STAGES[next])
  })
  const passed = MARKERS.filter((marker) => marker.value <= value)

  return (
    <div {...loopProps} className="grid w-full max-w-xl gap-4">
      <TimelineScrubber
        label="Deploy window"
        value={value}
        onValueChange={(next) => {
          handOver()
          setValue(next)
        }}
        min={0}
        max={100}
        step={1}
        markers={MARKERS}
        formatValue={(v) => `T+${v}m`}
        ticks={[
          { value: 0, label: "T+0m" },
          { value: 25, label: "T+25m" },
          { value: 50, label: "T+50m" },
          { value: 75, label: "T+75m" },
          { value: 100, label: "T+100m" },
        ]}
      />
      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {passed.length}/{MARKERS.length} events reached
      </p>
      <ul className="grid gap-1.5">
        {passed.length === 0 ? (
          <li className="text-xs font-normal text-muted-foreground">
            Scrub past T+8m to reach the first event.
          </li>
        ) : (
          passed.map((marker) => (
            <li
              key={marker.label}
              className="flex items-center gap-2 rounded-lg border border-border/35 bg-card px-3 py-2 text-xs font-normal text-foreground"
            >
              <span aria-hidden className="size-2 rotate-45 rounded-[1px] bg-brand" />
              {marker.label}
              <span className="ml-auto font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                T+{marker.value}m
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  )
}

export { TimelineScrubberExample }
export default TimelineScrubberExample
