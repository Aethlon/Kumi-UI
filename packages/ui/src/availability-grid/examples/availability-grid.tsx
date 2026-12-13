import * as React from "react"

import { Button } from "@kumi/ui/button"

import {
  AvailabilityGrid,
  type AvailabilitySegmentState,
} from "@kumi/ui/availability-grid"

function seededSegments(): AvailabilitySegmentState[] {
  return Array.from({ length: 60 }, (_, index) => {
    // First failed cluster: indices 12-16 (failed / degraded mix).
    if (index === 12 || index === 13 || index === 15) return "failed"
    if (index === 14 || index === 16) return "degraded"
    // Second failed cluster: indices 38-43 (failed / degraded mix).
    if (index === 38 || index === 41) return "degraded"
    if (index >= 39 && index <= 43) return "failed"
    return "ok"
  })
}

const INITIAL_SEGMENTS = seededSegments()
const INITIAL_UPTIME = 99.8

function randomSample(): { segments: AvailabilitySegmentState[]; uptime: number } {
  const segments: AvailabilitySegmentState[] = Array.from(
    { length: 60 },
    () => "ok" as const,
  )

  function placeCluster(start: number) {
    const length = 4 + Math.floor(Math.random() * 3)
    for (let offset = 0; offset < length; offset += 1) {
      const index = start + offset
      if (index >= segments.length) return
      segments[index] = Math.random() < 0.6 ? "failed" : "degraded"
    }
  }

  placeCluster(4 + Math.floor(Math.random() * 18))
  placeCluster(28 + Math.floor(Math.random() * 22))

  const uptime = Number((99.5 + Math.random() * 0.45).toFixed(2))
  return { segments, uptime }
}

function AvailabilityGridExample() {
  const [sample, setSample] = React.useState({
    segments: INITIAL_SEGMENTS,
    uptime: INITIAL_UPTIME,
  })

  function reset() {
    setSample({ segments: INITIAL_SEGMENTS, uptime: INITIAL_UPTIME })
  }

  return (
    <div className="flex w-full max-w-xl flex-col gap-4">
      <AvailabilityGrid uptime={sample.uptime} segments={sample.segments} />
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          onClick={() => setSample(randomSample())}
          className="min-h-11"
        >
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
      <AvailabilityGrid variant="quiet" size="sm" uptime={100} segments={[]} />
    </div>
  )
}

export default AvailabilityGridExample
