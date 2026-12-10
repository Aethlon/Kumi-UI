import { useState } from "react"

import { Button } from "@kumi/ui/button"
import { CanvasBoard, CanvasBoardNode } from "@kumi/ui/canvas-board"

export default function CanvasBoardDemo() {
  const [dotted, setDotted] = useState(true)

  return (
    <div className="flex w-full min-w-0 flex-col gap-3">
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          size="sm"
          variant={dotted ? "default" : "outline"}
          aria-pressed={dotted}
          onClick={() => setDotted((value) => !value)}
        >
          Dot grid
        </Button>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          GRID / {dotted ? "20PX" : "OFF"}
        </span>
      </div>
      <CanvasBoard label="Canvas / 01" meta="3 NODES" dotted={dotted} size="lg">
        <CanvasBoardNode nodeId="RELAY-A" label="Relay A" description="INLET / 02" x={6} y={8} />
        <CanvasBoardNode
          nodeId="RELAY-B"
          label="Relay B"
          description="ROUTE / 07"
          x={38}
          y={36}
        />
        <CanvasBoardNode
          nodeId="RELAY-C"
          label="Relay C"
          description="OUTLET / 11"
          x={62}
          y={62}
        />
      </CanvasBoard>
    </div>
  )
}
