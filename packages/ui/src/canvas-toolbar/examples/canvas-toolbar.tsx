import { useState } from "react"

import { CanvasToolbar, type CanvasTool } from "@kumi/ui/canvas-toolbar"

export default function CanvasToolbarDemo() {
  const [tool, setTool] = useState<CanvasTool>("brush")
  const [zoom, setZoom] = useState(100)
  const [status, setStatus] = useState("Canvas ready")

  return (
    <div className="grid w-full min-w-0 gap-3">
      <CanvasToolbar
        tool={tool}
        zoom={zoom}
        canUndo
        onToolChange={setTool}
        onZoomChange={setZoom}
        onSave={() => setStatus("Saved")}
        onExport={() => setStatus("Export queued")}
      />
      <div className="flex min-h-44 items-center justify-center overflow-hidden rounded-xl border border-border/35 bg-muted/30 p-4">
        <div
          aria-hidden="true"
          className="flex aspect-[16/9] w-full max-w-sm items-center justify-center rounded-lg border border-border/60 bg-card transition-transform duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ transform: `scale(${0.55 + (zoom / 100) * 0.45})` }}
        >
          <span className="font-dotmatrix text-xs text-muted-foreground">
            TOOL {tool.toUpperCase()} · {zoom}%
          </span>
        </div>
      </div>
      <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
        {status.toUpperCase()} · TOOL {tool.toUpperCase()} · ZOOM {zoom}%
      </p>
    </div>
  )
}
