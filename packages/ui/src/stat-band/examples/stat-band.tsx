import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { StatBand } from "@kumi/ui/stat-band"

export default function StatBandDemo() {
  const [cells, setCells] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>("Routes healthy")

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={cells ? "default" : "outline"}
          aria-pressed={cells}
          onClick={() => setCells((value) => !value)}
        >
          Cell tiles
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          SELECTED / {selectedId ?? "NONE"}
        </span>
      </div>
      <StatBand
        variant={cells ? "cells" : "default"}
        eyebrow="Network"
        title="Relay health"
        meta="UPDATED 08:42"
        selectedId={selectedId}
        onSelect={setSelectedId}
        stats={[
          {
            id: "Routes healthy",
            label: "Routes healthy",
            value: "99.98",
            suffix: "%",
            delta: "+0.4%",
            trend: "up",
            hint: "vs last week",
          },
          {
            id: "Median latency",
            label: "Median latency",
            value: "42",
            suffix: "MS",
            delta: "-3MS",
            trend: "down",
            hint: "faster is better",
          },
          {
            id: "Active relays",
            label: "Active relays",
            value: "128",
            delta: "0",
            trend: "flat",
          },
        ]}
      />
    </div>
  )
}
