import * as React from "react"

import { Button } from "@kumi/ui/button"

import { ErrorRate } from "@kumi/ui/error-rate"

interface Sample {
  points: number[]
  value: number
  breaches: number
}

/* Mostly-zero minute series with a few tiny ticks and two rose spike clusters.
   The headline is request-weighted, so it stays near 0.04% even though the
   per-minute peaks are tall. */
function buildInitial(): number[] {
  const points = Array.from({ length: 60 }, () => 0)
  const ticks: Record<number, number> = { 2: 0.12, 8: 0.07, 14: 0.18, 29: 0.09, 50: 0.14, 56: 0.06 }
  for (const [index, value] of Object.entries(ticks)) points[Number(index)] = value

  const firstCluster = [1.15, 2.05, 2.85, 1.75, 1.35]
  firstCluster.forEach((value, offset) => {
    points[17 + offset] = value
  })

  const secondCluster = [1.05, 1.85, 2.45, 1.55, 1.25, 1.05]
  secondCluster.forEach((value, offset) => {
    points[38 + offset] = value
  })

  return points
}

function buildSample(): Sample {
  const points = Array.from({ length: 60 }, () => 0)
  for (let tick = 0; tick < 6; tick += 1) {
    points[Math.floor(Math.random() * points.length)] = 0.05 + Math.random() * 0.25
  }

  const firstStart = 8 + Math.floor(Math.random() * 12)
  const secondStart = firstStart + 18 + Math.floor(Math.random() * 10)
  const shape = [0.45, 0.72, 1, 0.62, 0.48]
  const peak = 2.2 + Math.random() * 0.7
  shape.forEach((scale, offset) => {
    points[firstStart + offset] = Math.max(1.05, scale * peak)
  })
  shape.forEach((scale, offset) => {
    const value = Math.max(1.05, scale * peak * (0.8 + Math.random() * 0.25))
    const index = secondStart + offset
    if (index < points.length) points[index] = value
  })

  const breaches = points.filter((point) => point >= 1).length
  const mean = points.reduce((sum, point) => sum + point, 0) / points.length
  return { points, value: Number((mean / 8).toFixed(2)), breaches }
}

const INITIAL_POINTS = buildInitial()
const INITIAL_SAMPLE: Sample = {
  points: INITIAL_POINTS,
  value: 0.04,
  breaches: INITIAL_POINTS.filter((point) => point >= 1).length,
}

function ErrorRateExample() {
  const [sample, setSample] = React.useState(INITIAL_SAMPLE)

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <ErrorRate value={sample.value} points={sample.points} breaches={sample.breaches} />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" onClick={() => setSample(buildSample())} className="min-h-11 sm:min-h-9">
          New sample
        </Button>
        <Button
          type="button"
          size="sm"
          variant="secondary"
          onClick={() => setSample(INITIAL_SAMPLE)}
          className="min-h-11 sm:min-h-9"
        >
          Reset
        </Button>
      </div>
    </div>
  )
}

export default ErrorRateExample
