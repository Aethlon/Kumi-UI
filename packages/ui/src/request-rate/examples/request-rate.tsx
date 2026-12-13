import * as React from "react"

import { Button } from "@kumi/ui/button"

import { RequestRate } from "@kumi/ui/request-rate"

const INITIAL_SEED = 42
const INITIAL_VALUE = 1013
const POINT_COUNT = 60

function seededPoints(seed: number): number[] {
  let state = (seed * 2654435761) >>> 0 || 1
  return Array.from({ length: POINT_COUNT }, (_, index) => {
    state = (state * 1664525 + 1013904223) >>> 0
    const noise = state / 4294967296
    const hump = Math.exp(-((index - 42) ** 2) / 72) * 480
    const drift = Math.sin(index / 9) * 70 + Math.sin(index / 3.7) * 35
    return Math.max(180, Math.round(760 + drift + hump + (noise - 0.5) * 220))
  })
}

function average(points: number[]) {
  return Math.round(points.reduce((sum, point) => sum + point, 0) / points.length)
}

function RequestRateExample() {
  const [seed, setSeed] = React.useState(INITIAL_SEED)
  const [value, setValue] = React.useState(INITIAL_VALUE)
  const points = React.useMemo(() => seededPoints(seed), [seed])

  function newSample() {
    const nextSeed = seed + 101
    setSeed(nextSeed)
    setValue(average(seededPoints(nextSeed)))
  }

  function reset() {
    setSeed(INITIAL_SEED)
    setValue(INITIAL_VALUE)
  }

  return (
    <div className="flex w-full max-w-sm flex-col gap-4">
      <RequestRate
        value={value}
        unit="per minute"
        delta={{ text: "21% vs last hour average", direction: "down" }}
        points={points}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={newSample} className="min-h-11">
          New sample
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={reset}
          className="min-h-11"
        >
          Reset
        </Button>
      </div>
      <p className="text-xs font-normal text-muted-foreground">
        Hover the bars, or focus the chart and use the left and right arrow keys.
      </p>
    </div>
  )
}

export default RequestRateExample
