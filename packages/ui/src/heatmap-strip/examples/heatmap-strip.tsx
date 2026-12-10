import { useState } from "react"
import { HeatmapStrip } from "@kumi/ui/heatmap-strip"
import { Button } from "@kumi/ui/button"

const LOW = [0.1, 0.2, 0.15, 0.3, 0.25, 0.4, 0.2, 0.35, 0.2, 0.3]
const HIGH = [0.4, 0.7, 0.55, 0.9, 1, 0.75, 0.6, 0.95, 0.5, 0.8, 0.65, 0.85]

export default function HeatmapStripDemo() {
  const [hot, setHot] = useState(false)
  const [readout, setReadout] = useState("Hover a cell")

  return (
    <div className="grid w-full max-w-xl gap-3">
      <HeatmapStrip
        values={hot ? HIGH : LOW}
        title="Request intensity"
        unit="load"
        onCellHover={(cell, index) => setReadout(`Cell ${index + 1}: ${Math.round(cell.value * 100)}%`)}
        onCellSelect={(cell, index) => setReadout(`Selected cell ${index + 1}: ${Math.round(cell.value * 100)}%`)}
      />
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" size="sm" variant={!hot ? "default" : "outline"} onClick={() => setHot(false)}>
          Quiet range
        </Button>
        <Button type="button" size="sm" variant={hot ? "default" : "outline"} onClick={() => setHot(true)}>
          Peak range
        </Button>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground uppercase">
          {readout}
        </p>
      </div>
    </div>
  )
}
