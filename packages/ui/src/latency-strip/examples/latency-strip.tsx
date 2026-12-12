import * as React from "react"

import { Button } from "@kumi/ui/button"

import { LatencyStrip, type LatencyPoint } from "@kumi/ui/latency-strip"

/** Deterministic seeded sample: an LCG drives the series, so the example
    never depends on `Math.random` or the clock. */
function makeSample(seed: number): LatencyPoint[] {
  let state = (seed * 9973 + 7919) % 2147483648
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }
  return Array.from({ length: 36 }, (_, index) => {
    const r = next()
    const spike = index % 11 === 7
    const ms = spike ? Math.round(1050 + r * 450) : Math.round(70 + r * 620 + (index % 5) * 18)
    return { id: `req-${index + 1}`, ms }
  })
}

function LatencyStripExample() {
  const [seed, setSeed] = React.useState(1)
  const points = React.useMemo(() => makeSample(seed), [seed])

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <LatencyStrip points={points} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={() => setSeed((current) => current + 1)} className="min-h-11">
          New sample
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setSeed(1)}
          className="min-h-11"
        >
          Reset
        </Button>
      </div>
    </div>
  )
}

export default LatencyStripExample
