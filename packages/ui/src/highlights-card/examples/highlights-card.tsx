import { useState } from "react"

import { HighlightsCard } from "@kumi/ui/highlights-card"

import type { HighlightStat } from "../highlights-card.types"

const WEEKS: Record<string, HighlightStat[]> = {
  current: [
    { id: "conv", label: "Conversion", value: 4.8, unit: "%", delta: "+0.6%", deltaDirection: "up", spark: [3.9, 4.1, 4.0, 4.4, 4.6, 4.8] },
    { id: "arr", label: "New ARR", value: 128400, unit: "USD", delta: "+12%", deltaDirection: "up", spark: [90, 98, 104, 112, 121, 128] },
    { id: "lat", label: "p95 latency", value: 212, unit: "ms", delta: "-18%", deltaDirection: "down", spark: [260, 248, 236, 228, 218, 212] },
  ],
  previous: [
    { id: "conv", label: "Conversion", value: 4.2, unit: "%", delta: "-0.3%", deltaDirection: "down", spark: [4.6, 4.5, 4.4, 4.3, 4.2, 4.2] },
    { id: "arr", label: "New ARR", value: 114500, unit: "USD", delta: "+4%", deltaDirection: "up", spark: [104, 106, 109, 110, 112, 114] },
    { id: "lat", label: "p95 latency", value: 258, unit: "ms", delta: "+6%", deltaDirection: "up", spark: [240, 244, 250, 252, 255, 258] },
  ],
}

const buttonClass =
  "rounded-md border border-border/35 bg-card px-2.5 py-1.5 text-sm font-normal text-foreground transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"

export default function HighlightsCardDemo() {
  const [week, setWeek] = useState<keyof typeof WEEKS>("current")

  return (
    <div className="flex w-full max-w-lg flex-col gap-3">
      <HighlightsCard
        heading="Highlights"
        description={week === "current" ? "Week 42 · current" : "Week 41 · previous"}
        stats={WEEKS[week]}
      />
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          aria-pressed={week === "current"}
          onClick={() => setWeek("current")}
          className={buttonClass}
        >
          This week
        </button>
        <button
          type="button"
          aria-pressed={week === "previous"}
          onClick={() => setWeek("previous")}
          className={buttonClass}
        >
          Last week
        </button>
      </div>
    </div>
  )
}
