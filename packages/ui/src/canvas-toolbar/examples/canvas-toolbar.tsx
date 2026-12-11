import * as React from "react"

import { CanvasToolbar, type CanvasTool } from "@kumi/ui/canvas-toolbar"

const PRESETS: Array<{ tool: CanvasTool; zoom: number }> = [
  { tool: "brush", zoom: 100 },
  { tool: "eraser", zoom: 125 },
  { tool: "select", zoom: 75 },
  { tool: "hand", zoom: 150 },
]

/* Living preview: a calm autoplay of the primary state change. It pauses on
   hover/focus, hands over permanently on the first user interaction, and
   stays static under prefers-reduced-motion. */
function useLivingLoop(step: () => void, intervalMs = 2600) {
  const stepRef = React.useRef(step)
  stepRef.current = step
  const [paused, setPaused] = React.useState(false)
  const [engaged, setEngaged] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  React.useEffect(() => {
    const query = window.matchMedia?.("(prefers-reduced-motion: reduce)")
    if (!query) return
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener?.("change", sync)
    return () => query.removeEventListener?.("change", sync)
  }, [])

  React.useEffect(() => {
    if (paused || engaged || reduced) return
    const timer = window.setInterval(() => stepRef.current(), intervalMs)
    return () => window.clearInterval(timer)
  }, [paused, engaged, reduced, intervalMs])

  const handOver = () => setEngaged(true)

  return {
    handOver,
    loopProps: {
      "data-autoplay": engaged ? "handed-over" : reduced ? "static" : paused ? "paused" : "on",
      onPointerEnter: () => setPaused(true),
      onPointerLeave: () => setPaused(false),
      onFocusCapture: () => setPaused(true),
      onBlurCapture: () => setPaused(false),
      onPointerDown: handOver,
      onKeyDown: (event: React.KeyboardEvent) => {
        if (event.key !== "Tab") handOver()
      },
    },
  }
}

export default function CanvasToolbarDemo() {
  const [tool, setTool] = React.useState<CanvasTool>("brush")
  const [zoom, setZoom] = React.useState(100)
  const [status, setStatus] = React.useState("Canvas ready")
  const indexRef = React.useRef(0)
  const loop = useLivingLoop(() => {
    indexRef.current = (indexRef.current + 1) % PRESETS.length
    const next = PRESETS[indexRef.current] ?? PRESETS[0]
    if (!next) return
    setTool(next.tool)
    setZoom(next.zoom)
  })

  return (
    <div {...loop.loopProps} className="grid w-full min-w-0 gap-3">
      <CanvasToolbar
        tool={tool}
        zoom={zoom}
        canUndo
        onToolChange={(next) => {
          loop.handOver()
          setTool(next)
        }}
        onZoomChange={(next) => {
          loop.handOver()
          setZoom(next)
        }}
        onSave={() => {
          loop.handOver()
          setStatus("Saved")
        }}
        onExport={() => {
          loop.handOver()
          setStatus("Export queued")
        }}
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
