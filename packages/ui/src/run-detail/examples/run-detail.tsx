import * as React from "react"

import { Button } from "@kumi/ui/button"
import { RunDetail } from "@kumi/ui/run-detail"
import type { RunDetailRun } from "@kumi/ui/run-detail"

const INITIAL_RUN: RunDetailRun = {
  id: "#4821",
  title: "Theme toggles wiring",
  status: "running",
  summary: "Wiring the theme toggles into settings and verifying the toggles persist.",
  progress: 62,
  startedAt: "08:42",
  duration: "03:12",
  steps: "3 / 5",
  tokens: 18420,
  cost: "$0.42",
  model: "Sentinel-2",
  environment: "staging",
}

export default function RunDetailExample() {
  const [run, setRun] = React.useState(INITIAL_RUN)

  function advance() {
    setRun((current) => {
      const progress = Math.min(100, (current.progress ?? 0) + 19)
      return {
        ...current,
        progress,
        status: progress >= 100 ? "done" : "running",
        steps: progress >= 100 ? "5 / 5" : current.steps,
      }
    })
  }

  function fail() {
    setRun((current) => ({ ...current, status: "failed", error: "Step 4 timed out after 120s" }))
  }

  return (
    <div className="flex w-full max-w-md flex-col gap-3">
      <RunDetail run={run} />
      <div className="flex flex-wrap items-center gap-1.5">
        <Button
          type="button"
          size="sm"
          variant="secondary"
          disabled={run.status !== "running"}
          onClick={advance}
          className="min-h-9 sm:min-h-7"
        >
          Advance progress
        </Button>
        <Button
          type="button"
          size="sm"
          variant="destructive"
          disabled={run.status !== "running"}
          onClick={fail}
          className="min-h-9 sm:min-h-7"
        >
          Simulate failure
        </Button>
        <p
          aria-live="polite"
          className="font-dotmatrix text-xs tracking-widest text-muted-foreground uppercase"
        >
          {run.status}
        </p>
      </div>
    </div>
  )
}
