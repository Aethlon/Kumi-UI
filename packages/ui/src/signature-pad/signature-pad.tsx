import * as React from "react"
import {
  ArrowUUpLeftIcon as ArrowUUpLeft,
  EraserIcon as Eraser,
  PenNibIcon as PenNib,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { signaturePadVariants, type SignaturePadVariantProps } from "./signature-pad.variants"
import type { SignaturePadPoint, SignaturePadProps } from "./signature-pad.types"

const CANVAS_WIDTH = 720
const CANVAS_HEIGHT = 288

function SignaturePad({
  className,
  label = "Signature",
  description = "Draw with a pointer or touch. Use Undo or Clear to amend.",
  disabled = false,
  strokeWidth = 2.5,
  onStrokeCountChange,
  onClear,
  onStrokeEnd,
  variant,
  size,
  ...props
}: SignaturePadProps & SignaturePadVariantProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)
  const drawingRef = React.useRef(false)
  const strokesRef = React.useRef<SignaturePadPoint[][]>([])
  const [strokeCount, setStrokeCount] = React.useState(0)
  const [isDrawing, setIsDrawing] = React.useState(false)
  const labelId = React.useId()
  const hintId = React.useId()

  const redraw = React.useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    let color = "currentColor"
    try {
      const value = getComputedStyle(canvas).getPropertyValue("--foreground").trim()
      if (value) color = value
    } catch {
      color = "currentColor"
    }
    ctx.strokeStyle = color
    ctx.lineWidth = strokeWidth
    ctx.lineCap = "round"
    ctx.lineJoin = "round"
    for (const stroke of strokesRef.current) {
      if (stroke.length === 0) continue
      ctx.beginPath()
      ctx.moveTo(stroke[0].x, stroke[0].y)
      for (const point of stroke.slice(1)) ctx.lineTo(point.x, point.y)
      if (stroke.length === 1) ctx.lineTo(stroke[0].x, stroke[0].y)
      ctx.stroke()
    }
  }, [strokeWidth])

  React.useEffect(() => {
    redraw()
  }, [redraw])

  function toPoint(event: React.PointerEvent<HTMLCanvasElement>): SignaturePadPoint {
    const canvas = event.currentTarget
    const rect = canvas.getBoundingClientRect()
    const width = rect.width || CANVAS_WIDTH
    const height = rect.height || CANVAS_HEIGHT
    const x = Math.min(Math.max(((event.clientX - rect.left) / width) * canvas.width, 0), canvas.width)
    const y = Math.min(Math.max(((event.clientY - rect.top) / height) * canvas.height, 0), canvas.height)
    return { x, y }
  }

  function handlePointerDown(event: React.PointerEvent<HTMLCanvasElement>) {
    if (disabled || drawingRef.current) return
    drawingRef.current = true
    setIsDrawing(true)
    strokesRef.current = [...strokesRef.current, [toPoint(event)]]
    setStrokeCount(strokesRef.current.length)
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      /* Pointer capture is an enhancement; drawing still works without it. */
    }
    redraw()
  }

  function handlePointerMove(event: React.PointerEvent<HTMLCanvasElement>) {
    if (disabled || !drawingRef.current) return
    const strokes = strokesRef.current
    const current = strokes[strokes.length - 1]
    if (!current) return
    current.push(toPoint(event))
    redraw()
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLCanvasElement>) {
    if (!drawingRef.current) return
    drawingRef.current = false
    setIsDrawing(false)
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    } catch {
      /* Capture may already have been released by the browser. */
    }
    const strokes = strokesRef.current
    const last = strokes[strokes.length - 1]
    if (last) onStrokeEnd?.([...last])
    onStrokeCountChange?.(strokes.length)
  }

  function handleUndo() {
    if (disabled || strokesRef.current.length === 0) return
    strokesRef.current = strokesRef.current.slice(0, -1)
    setStrokeCount(strokesRef.current.length)
    redraw()
    onStrokeCountChange?.(strokesRef.current.length)
  }

  function handleClear() {
    if (disabled || strokesRef.current.length === 0) return
    strokesRef.current = []
    drawingRef.current = false
    setIsDrawing(false)
    setStrokeCount(0)
    redraw()
    onClear?.()
    onStrokeCountChange?.(0)
  }

  const signed = strokeCount > 0

  return (
    <div data-slot="signature-pad" data-signed={signed || undefined} data-stroke-count={strokeCount} className={cn(signaturePadVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={labelId} className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <PenNib size={16} weight="light" aria-hidden className="text-muted-foreground" />
          {label}
        </span>
        <Badge
          key={signed ? "signed" : "unsigned"}
          variant="outline"
          className={cn(
            "s02-pop-in transition-[color,background-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
            signed && "text-rx-emerald",
          )}
        >
          {signed ? "Signed" : "Unsigned"}
        </Badge>
      </div>
      <canvas
        ref={canvasRef}
        data-slot="signature-pad-canvas"
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        role="img"
        aria-labelledby={labelId}
        aria-describedby={hintId}
        aria-label={label}
        data-drawing={isDrawing || undefined}
        tabIndex={disabled ? -1 : 0}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        className={cn(
          "block h-44 w-full touch-none rounded-lg border border-border/35 bg-background transition-[opacity,border-color,box-shadow] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/50 data-drawing:border-foreground/50 data-drawing:shadow-[0_0_0_1px_color-mix(in_srgb,var(--foreground)_18%,transparent)]",
          disabled ? "cursor-not-allowed opacity-50" : "cursor-crosshair",
        )}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p id={hintId} className="min-w-0 flex-1 text-xs font-normal text-muted-foreground">
          {description}
        </p>
        <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
          {strokeCount} {strokeCount === 1 ? "stroke" : "strokes"}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <Button type="button" variant="ghost" size="sm" disabled={disabled || !signed} onClick={handleUndo}>
          <ArrowUUpLeft data-icon="inline-start" aria-hidden />
          Undo stroke
        </Button>
        <Button type="button" variant="outline" size="sm" disabled={disabled || !signed} onClick={handleClear}>
          <Eraser data-icon="inline-start" aria-hidden />
          Clear signature
        </Button>
      </div>
    </div>
  )
}

export { SignaturePad }
