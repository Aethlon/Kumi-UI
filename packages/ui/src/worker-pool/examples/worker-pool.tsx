import * as React from "react"

import { Button } from "@kumi/ui/button"

import { WorkerPool } from "@kumi/ui/worker-pool"

const TOTAL = 8

/** Deterministic seeded 60-period sample (1..8) with two plateaus at full
    capacity, so the example never depends on `Math.random` or the clock.
    The seed-1 sample — restored by Reset — has plateaus of 3 and 4 periods,
    matching the card's `busy={3}` headline state. */
function makeSeries(seed: number): number[] {
  let state = (seed * 9973 + 7919) % 2147483648
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }

  let value = 3
  const series = Array.from({ length: 60 }, () => {
    const r = next()
    value = Math.min(7, Math.max(1, value + (r < 0.34 ? -1 : r < 0.67 ? 0 : 1)))
    return value
  })

  const firstStart = seed === 1 ? 14 : 10 + ((seed * 7) % 9)
  const secondStart = seed === 1 ? 38 : 34 + ((seed * 11) % 9)
  for (let index = firstStart; index < firstStart + 3; index += 1) series[index] = TOTAL
  for (let index = secondStart; index < secondStart + 4; index += 1) series[index] = TOTAL

  return series
}

function WorkerPoolExample() {
  const [seed, setSeed] = React.useState(1)
  const [busy, setBusy] = React.useState(3)
  const series = React.useMemo(() => makeSeries(seed), [seed])

  function newSample() {
    const nextSeed = seed + 1
    const nextSeries = makeSeries(nextSeed)
    setSeed(nextSeed)
    setBusy(nextSeries[nextSeries.length - 1])
  }

  function reset() {
    setSeed(1)
    setBusy(3)
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <WorkerPool busy={busy} total={TOTAL} series={series} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={newSample} className="min-h-11">
          New sample
        </Button>
        <Button type="button" size="sm" variant="secondary" onClick={reset} className="min-h-11">
          Reset
        </Button>
      </div>
    </div>
  )
}

export default WorkerPoolExample
