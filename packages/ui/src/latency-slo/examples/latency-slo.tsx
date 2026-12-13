import * as React from "react"

import { Button } from "@kumi/ui/button"

import { LatencySlo } from "@kumi/ui/latency-slo"

/** Deterministic seeded sample: an LCG drives the series, so the example
    never depends on `Math.random` or the clock. Two fixed breach clusters
    (5 + 6 periods over the 300ms SLO) sit in every sample; the first seed is
    calibrated to the reference readout (p95 189, p50 84, 11 breaches). */
function makeSample(seed: number) {
  let state = (seed * 9973 + 7919) % 2147483648
  const next = () => {
    state = (state * 1103515245 + 12345) % 2147483648
    return state / 2147483648
  }

  const seriesP50: number[] = []
  let p50Prev = 78
  for (let index = 0; index < 60; index += 1) {
    p50Prev = Math.min(115, Math.max(55, p50Prev + Math.round((next() - 0.45) * 18)))
    seriesP50.push(p50Prev)
  }

  const inBreach = (index: number) => (index >= 17 && index <= 21) || (index >= 41 && index <= 46)
  const seriesP95 = Array.from({ length: 60 }, (_, index) => {
    if (inBreach(index)) return Math.round(330 + next() * 130)
    return Math.round(130 + next() * 70 + (index % 7) * 3)
  })

  if (seed === 1) {
    seriesP95[59] = 189
    seriesP50[59] = 84
  }

  return {
    seriesP95,
    seriesP50,
    value: seriesP95[59],
    p50: seriesP50[59],
    breaches: seriesP95.filter((ms) => ms > 300).length,
  }
}

function LatencySloExample() {
  const [seed, setSeed] = React.useState(1)
  const sample = React.useMemo(() => makeSample(seed), [seed])

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <LatencySlo
        value={sample.value}
        sloMs={300}
        p50={sample.p50}
        breaches={sample.breaches}
        seriesP95={sample.seriesP95}
        seriesP50={sample.seriesP50}
      />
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

export default LatencySloExample
