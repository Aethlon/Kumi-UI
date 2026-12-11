import * as React from "react"
import { DownloadSimpleIcon as DownloadSimple, EraserIcon as Eraser } from "@kumi/icons"

import { Artifact } from "../artifact/artifact"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

function strokeColor(canvas: HTMLCanvasElement) {
  const styles = getComputedStyle(canvas)
  return styles.getPropertyValue("--foreground").trim() || styles.color
}

function CanvasArtifact({
  title,
  height = 240,
  version,
  fileName = "canvas-artifact.png",
  className,
}: {
  title: string
  height?: number
  version?: string
  fileName?: string
  className?: string
}) {
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const drawingRef = React.useRef(false)
  const lastRef = React.useRef<{ x: number; y: number } | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    const width = canvas.clientWidth || 480
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
  }, [height])

  function position(event: React.PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect()
    return { x: event.clientX - rect.left, y: event.clientY - rect.top }
  }

  function drawTo(point: { x: number; y: number }) {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    const last = lastRef.current
    if (!canvas || !ctx || !last) return
    ctx.strokeStyle = strokeColor(canvas)
    ctx.lineWidth = 2
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    ctx.beginPath()
    ctx.moveTo(last.x, last.y)
    ctx.lineTo(point.x, point.y)
    ctx.stroke()
  }

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    event.preventDefault()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* pointer capture is best-effort */
    }
    drawingRef.current = true
    lastRef.current = position(event)
    drawTo(lastRef.current)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return
    const point = position(event)
    drawTo(point)
    lastRef.current = point
  }

  function stopDrawing() {
    drawingRef.current = false
    lastRef.current = null
  }

  function clear() {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) return
    ctx.save()
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.restore()
  }

  function download() {
    const canvas = canvasRef.current
    if (!canvas) return
    const link = document.createElement("a")
    link.download = fileName
    link.href = canvas.toDataURL("image/png")
    link.click()
  }

  return (
    <Artifact
      title={title}
      version={version}
      className={className}
      footer={
        <div className="flex items-center justify-between gap-3">
          <span className="uppercase">Sketch · Pointer</span>
          <span className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={clear}
              className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            >
              <Eraser size={16} weight="light" />
              Clear
            </Button>
            <Button
              type="button"
              size="sm"
              variant="secondary"
              onClick={download}
              className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11"
            >
              <DownloadSimple size={16} weight="light" />
              Download
            </Button>
          </span>
        </div>
      }
    >
      <div className="s02-reveal min-w-0" style={{ animationDuration: "250ms" }}>
      <canvas
        ref={canvasRef}
        data-slot="canvas-artifact-surface"
        aria-label={`${title} drawing surface`}
        role="img"
        style={{ height }}
        className={cn(
          "block w-full cursor-crosshair touch-none rounded-xl bg-muted/20",
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
      />
      </div>
    </Artifact>
  )
}

export { CanvasArtifact }
