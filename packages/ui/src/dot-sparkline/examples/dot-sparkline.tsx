import * as React from "react"

import { Button } from "@kumi/ui/button"

import { DotSparkline } from "@kumi/ui/dot-sparkline"

const INITIAL_DATA = [12, 18, 15, 22, 19, 26, 24, 31]

/* Deterministic random-walk steps so the demo is stable run to run. */
const APPEND_STEPS = [4, -6, 7, -3, 5, -8, 3, 6, -4, 2, -5, 8, -2, 4, -7, 5]

const MAX_POINTS = 24

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

function DotSparklineExample() {
  const [data, setData] = React.useState(INITIAL_DATA)
  const [stepIndex, setStepIndex] = React.useState(0)

  function appendPoint() {
    const step = APPEND_STEPS[stepIndex % APPEND_STEPS.length]
    setStepIndex((current) => current + 1)
    setData((current) => {
      const last = current[current.length - 1] ?? 0
      return [...current, clamp(last + step, 4, 48)].slice(-MAX_POINTS)
    })
  }

  function reset() {
    setData(INITIAL_DATA)
    setStepIndex(0)
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <DotSparkline data={data} label="Requests per minute" rows={6} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={appendPoint} className="min-h-11">
          Append point
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={reset} className="min-h-11">
          Reset
        </Button>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {data.length} pts
        </span>
      </div>
    </div>
  )
}

export default DotSparklineExample
