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

function TimelineScrubberExample() {
  const [value, setValue] = React.useState(26)
  const [showMarkers, setShowMarkers] = React.useState(true)
  const passed = MARKERS.filter((marker) => marker.value <= value)

  return (
    <div className="grid w-full max-w-xl gap-4">
      <TimelineScrubber
        label="Deploy window"
        value={value}
        onValueChange={setValue}
        min={0}
        max={100}
        step={1}
        markers={MARKERS}
        showMarkers={showMarkers}
        formatValue={(v) => `T+${v}m`}
        ticks={[
          { value: 0, label: "T+0m" },
          { value: 25, label: "T+25m" },
          { value: 50, label: "T+50m" },
          { value: 75, label: "T+75m" },
          { value: 100, label: "T+100m" },
        ]}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          aria-pressed={showMarkers}
          onClick={() => setShowMarkers((s) => !s)}
          className="rounded-lg border border-border/35 bg-muted/50 px-2.5 py-1.5 text-xs font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50"
        >
          {showMarkers ? "Markers shown" : "Markers hidden"}
        </button>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {passed.length}/{MARKERS.length} events reached
        </span>
      </div>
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
