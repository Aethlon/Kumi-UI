import * as React from "react"
import {
  CheckIcon as Check,
  EraserIcon as Eraser,
  ImageSquareIcon as ImageSquare,
  PaintBrushIcon as PaintBrush,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { inpaintCanvasVariants, type InpaintCanvasVariantProps } from "./inpaint-canvas.variants"
import type { InpaintCanvasProps, InpaintPoint, InpaintStroke } from "./inpaint-canvas.types"

const VIEW_HEIGHT = 62.5

function clampPercent(value: number) {
  if (!Number.isFinite(value)) return 0
  return Math.min(100, Math.max(0, value))
}

function InpaintCanvas({
  title = "Inpaint mask",
  hint = "Paint over the area to regenerate",
  brushSize = 44,
  hardness = 80,
  eraser = false,
  disabled = false,
  onStrokeCountChange,
  onApply,
  onClear,
  children,
  className,
  variant,
  size,
  ...props
}: InpaintCanvasProps & InpaintCanvasVariantProps) {
  const [strokes, setStrokes] = React.useState<InpaintStroke[]>([])
  const [cursor, setCursor] = React.useState<InpaintPoint & { visible: boolean }>({
    x: 50,
    y: 50,
    visible: false,
  })
  const [applied, setApplied] = React.useState(false)
  const drawingRef = React.useRef(false)
  const keyboardStrokeRef = React.useRef<string | null>(null)
  const idRef = React.useRef(0)
  const hintId = React.useId()

  React.useEffect(() => {
    onStrokeCountChange?.(strokes.length)
  }, [strokes.length, onStrokeCountChange])

  const tintOpacity = 0.16 + (Math.min(100, Math.max(0, hardness)) / 100) * 0.34

  function pointFromEvent(event: React.PointerEvent<HTMLDivElement>): InpaintPoint {
    const rect = event.currentTarget.getBoundingClientRect()
    const width = rect.width || 480
    const height = rect.height || 300
    return {
      x: clampPercent(((event.clientX - rect.left) / width) * 100),
      y: clampPercent(((event.clientY - rect.top) / height) * 100),
    }
  }

  function eraseAt(point: InpaintPoint) {
    const threshold = Math.max(3, brushSize / 9)
    setStrokes((current) =>
      current.filter(
        (stroke) =>
          !stroke.points.some((p) => {
            const dx = p.x - point.x
            const dy = (p.y - point.y) * (100 / VIEW_HEIGHT)
            return Math.hypot(dx, dy) < threshold * 1.6
          }),
      ),
    )
    setApplied(false)
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled) return
    event.preventDefault()
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* pointer capture is best-effort */
    }
    const point = pointFromEvent(event)
    setCursor({ ...point, visible: true })
    drawingRef.current = true
    keyboardStrokeRef.current = null
    if (eraser) {
      eraseAt(point)
      return
    }
    idRef.current += 1
    const stroke: InpaintStroke = { id: `stroke-${idRef.current}`, points: [point], size: brushSize }
    setStrokes((current) => [...current, stroke])
    setApplied(false)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const point = pointFromEvent(event)
    setCursor({ ...point, visible: true })
    if (!drawingRef.current || disabled) return
    if (eraser) {
      eraseAt(point)
      return
    }
    setStrokes((current) => {
      if (!current.length) return current
      const last = current[current.length - 1]
      const tail = last.points[last.points.length - 1]
      if (tail && Math.hypot(point.x - tail.x, point.y - tail.y) < 0.4) return current
      const next = [...current]
      next[next.length - 1] = { ...last, points: [...last.points, point] }
      return next
    })
  }

  function stopDrawing() {
    drawingRef.current = false
  }

  function handlePointerLeave() {
    setCursor((current) => ({ ...current, visible: false }))
    stopDrawing()
  }

  // Keyboard equivalent for pointer painting: arrow keys move the brush on
  // the focused surface (Shift for a larger step) and paint one continuous
  // stroke until the pointer takes over or the mask is cleared.
  function handleSurfaceKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled) return
    const step = event.shiftKey ? 10 : 2
    let dx = 0
    let dy = 0
    if (event.key === "ArrowLeft") dx = -step
    else if (event.key === "ArrowRight") dx = step
    else if (event.key === "ArrowUp") dy = -step
    else if (event.key === "ArrowDown") dy = step
    else return
    event.preventDefault()
    const next = {
      x: clampPercent(cursor.x + dx),
      y: clampPercent(cursor.y + dy),
    }
    setCursor({ ...next, visible: true })
    if (eraser) {
      eraseAt(next)
      return
    }
    setApplied(false)
    const activeId = keyboardStrokeRef.current
    if (activeId) {
      setStrokes((current) =>
        current.map((stroke) => {
          if (stroke.id !== activeId) return stroke
          const tail = stroke.points[stroke.points.length - 1]
          if (tail && Math.hypot(next.x - tail.x, next.y - tail.y) < 0.4) return stroke
          return { ...stroke, points: [...stroke.points, next] }
        }),
      )
    } else {
      idRef.current += 1
      const stroke: InpaintStroke = { id: `stroke-${idRef.current}`, points: [next], size: brushSize }
      keyboardStrokeRef.current = stroke.id
      setStrokes((current) => [...current, stroke])
    }
  }

  function clear() {
    setStrokes([])
    keyboardStrokeRef.current = null
    setApplied(false)
    onClear?.()
  }

  function apply() {
    setApplied(true)
    onApply?.(strokes)
  }

  return (
    <div
      data-slot="inpaint-canvas"
      className={cn(inpaintCanvasVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="flex min-w-0 items-start gap-2.5">
          <span className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <PaintBrush size={16} weight="light" aria-hidden />
          </span>
          <span className="min-w-0">
            <span className="block truncate text-sm font-normal text-foreground">{title}</span>
            <span id={hintId} className="block text-xs font-normal text-muted-foreground">
              {hint}
            </span>
          </span>
        </div>
        <span className="flex items-center gap-1.5">
          <Badge variant="outline" className="font-dotmatrix">
            <span
              key={strokes.length}
              className="s02-pop-in inline-block motion-reduce:animate-none"
            >
              {strokes.length} {strokes.length === 1 ? "STROKE" : "STROKES"}
            </span>
          </Badge>
          {applied ? (
            <Badge className="s02-pop-in bg-brand font-dotmatrix text-brand-foreground motion-reduce:animate-none">
              MASK READY
            </Badge>
          ) : null}
        </span>
      </div>

      <div
        data-slot="inpaint-canvas-surface"
        role="img"
        aria-label={`${title} — paint a mask over the area to regenerate, or focus here and use the arrow keys to paint. ${strokes.length} strokes painted.`}
        aria-describedby={hintId}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? undefined : 0}
        className={cn(
          "relative mt-3 aspect-[16/10] w-full touch-none overflow-hidden rounded-xl border border-border/35 bg-muted/40 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50",
          disabled ? "cursor-not-allowed opacity-60" : "cursor-crosshair",
        )}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={stopDrawing}
        onPointerCancel={stopDrawing}
        onPointerLeave={handlePointerLeave}
        onKeyDown={handleSurfaceKeyDown}
      >
        {children ?? (
          <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-muted-foreground">
            <ImageSquare size={28} weight="light" aria-hidden />
            <span className="text-sm font-normal">Base image</span>
          </span>
        )}

        <svg
          aria-hidden="true"
          data-slot="inpaint-canvas-mask"
          viewBox={`0 0 100 ${VIEW_HEIGHT}`}
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          {strokes.map((stroke) => (
            <polyline
              key={stroke.id}
              points={stroke.points
                .map((p) => `${p.x.toFixed(2)},${(p.y * (VIEW_HEIGHT / 100)).toFixed(2)}`)
                .join(" ")}
              fill="none"
              stroke="var(--brand)"
              strokeOpacity={tintOpacity}
              strokeWidth={Math.max(0.8, stroke.size / 48)}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        {cursor.visible && !disabled ? (
          <span
            aria-hidden="true"
            data-slot="inpaint-canvas-brush"
            className={cn(
              "pointer-events-none absolute rounded-full border transition-[opacity] duration-150 ease-[var(--ease-snappy)]",
              eraser ? "border-foreground/70 bg-background/30" : "border-brand bg-brand/20",
            )}
            style={{
              left: `${cursor.x}%`,
              top: `${cursor.y}%`,
              width: brushSize,
              height: brushSize,
              transform: "translate(-50%, -50%)",
              opacity: 0.35 + (Math.min(100, Math.max(0, hardness)) / 100) * 0.65,
            }}
          />
        ) : null}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          {cursor.visible
            ? `${String(Math.round(cursor.x)).padStart(3, "0")},${String(Math.round(cursor.y)).padStart(3, "0")}`
            : "---,---"}
          {eraser ? " · ERASER" : " · BRUSH"}
        </span>
        <span className="flex items-center gap-1.5">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={disabled || strokes.length === 0}
            onClick={clear}
            className="min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <Eraser size={16} weight="light" aria-hidden />
            Clear
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={disabled || strokes.length === 0}
            onClick={apply}
            className="min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] motion-reduce:active:scale-100"
          >
            <Check size={16} weight="light" aria-hidden />
            Apply mask
          </Button>
        </span>
      </div>
    </div>
  )
}

export { InpaintCanvas }
