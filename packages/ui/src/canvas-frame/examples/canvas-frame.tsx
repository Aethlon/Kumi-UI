import { useEffect, useState } from "react"

import { Button } from "@kumi/ui/button"
import { CanvasFrame, type CanvasFrameAspect } from "@kumi/ui/canvas-frame"
import { useDemoValues } from "@kumi/ui/playground"

const ASPECTS: CanvasFrameAspect[] = ["16/9", "4/3", "1/1", "9/16"]

export default function CanvasFrameDemo() {
  const v = useDemoValues<{ aspect: CanvasFrameAspect; disabled: boolean }>("canvas-frame")
  const [aspect, setAspect] = useState<CanvasFrameAspect>(v.aspect)
  const [guides, setGuides] = useState(true)
  const [zoom, setZoom] = useState(100)

  useEffect(() => {
    setAspect(v.aspect)
  }, [v.aspect])

  return (
    <div className="grid w-full min-w-0 gap-3">
      <CanvasFrame
        title="Frame 01 — Harbour dawn"
        aspect={aspect}
        guides={guides}
        zoom={zoom}
        disabled={v.disabled}
        onGuidesChange={setGuides}
        onZoomChange={setZoom}
      >
        <div className="flex flex-col items-center gap-2 px-4 text-center">
          <span aria-hidden="true" className="size-10 rounded-full bg-rx-amber/70" />
          <span className="font-dotmatrix text-xs text-muted-foreground">SCENE 01</span>
          <span className="text-sm font-normal text-foreground">
            Harbour dawn — key frame
          </span>
        </div>
      </CanvasFrame>

      <div className="flex flex-wrap items-center gap-1.5" aria-label="Frame aspect">
        {ASPECTS.map((value) => (
          <Button
            key={value}
            type="button"
            size="sm"
            variant={value === aspect ? "secondary" : "ghost"}
            aria-pressed={value === aspect}
            onClick={() => setAspect(value)}
            className="font-dotmatrix focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            {value}
          </Button>
        ))}
        <span aria-live="polite" className="ml-auto font-dotmatrix text-xs text-muted-foreground">
          {aspect} · GUIDES {guides ? "ON" : "OFF"} · {zoom}%
        </span>
      </div>
    </div>
  )
}
