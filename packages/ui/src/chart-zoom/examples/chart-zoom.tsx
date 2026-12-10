import { useState } from "react"

import { ChartZoom } from "@kumi/ui/chart-zoom"

const DATA = [3, 6, 4, 8, 5, 9, 7, 11, 8, 12, 9, 10, 13, 11, 14, 10, 12, 15, 11, 13]

export default function ChartZoomDemo() {
  const [zoom, setZoom] = useState(1)

  return (
    <div className="grid w-full max-w-md gap-3">
      <ChartZoom data={DATA} label="Requests per minute" zoom={zoom} onZoomChange={setZoom} />
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {`ZOOM ${zoom.toFixed(1)}× · ${Math.ceil(DATA.length / zoom)} BARS VISIBLE`}
      </p>
    </div>
  )
}
