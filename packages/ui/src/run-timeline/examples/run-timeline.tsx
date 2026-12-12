import * as React from "react"

import { Button } from "@kumi/ui/button"

import { RunTimeline, type RunTimelineStep } from "@kumi/ui/run-timeline"

const STEPS: RunTimelineStep[] = [
  { id: "draft", label: "Read the review draft", detail: "Review v3, 6 pages, 41 figures", seconds: 1.1 },
  { id: "filing", label: "Read the 10-Q", detail: "Quarter to 23 Nov 2025, 4 tables", seconds: 1.6 },
  { id: "matched", label: "Matched each figure to its line", detail: "41 of 41 figures have a source line", seconds: 2.4 },
  { id: "ratios", label: "Recomputed the ratios", detail: "Margin, growth and EPS from the 10-Q's lines", seconds: 0.9 },
  { id: "compared", label: "Compared the draft with the 10-Q", detail: "40 tie out · Operating margin: draft 3.7%, 10-Q 3.66%", seconds: 1.8 },
  { id: "tieout", label: "Tie-out", detail: "Sign-off pack ready for review", seconds: 1.2 },
]

function RunTimelineExample() {
  const [runKey, setRunKey] = React.useState(0)

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <RunTimeline
        key={runKey}
        title={
          <>
            Q1 FY26 review <span className="text-muted-foreground">/ Tie-out</span>
          </>
        }
        subtitle="Costco · started at 09:08:01 by Maya"
        startedAt="09:08:01"
        steps={STEPS}
        autoplay
        loop
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setRunKey((key) => key + 1)}
          className="min-h-11 sm:min-h-9"
        >
          Restart run
        </Button>
      </div>
    </div>
  )
}

export default RunTimelineExample
