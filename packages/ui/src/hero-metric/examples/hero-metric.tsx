import { useState } from "react"

import { HeroMetric } from "@kumi/ui/hero-metric"

const SERIES = {
  up: [4, 7, 5, 9, 6, 11, 8, 12, 10, 14, 12, 16],
  down: [16, 13, 14, 11, 12, 9, 11, 8, 10, 7, 9, 6],
}

export default function HeroMetricDemo() {
  const [down, setDown] = useState(false)

  return (
    <div className="grid w-full max-w-md gap-3">
      <HeroMetric
        label="Runs per hour"
        value={down ? 6842 : 12849}
        unit="runs"
        delta={down ? -6.8 : 18.2}
        data={down ? SERIES.down : SERIES.up}
        caption={down ? "Falling behind the 7-day average" : "Above the 7-day average of 10,412 runs"}
      >
        <button
          type="button"
          onClick={() => setDown((current) => !current)}
          className="w-fit rounded-md border border-border/35 bg-background px-2.5 py-1.5 text-sm text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
        >
          {down ? "Show growth" : "Show contraction"}
        </button>
      </HeroMetric>
    </div>
  )
}
