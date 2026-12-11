import * as React from "react"
import { FrameIcon as FrameCorners, MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Switch } from "../switch/switch"
import {
  canvasFrameSurfaceVariants,
  canvasFrameVariants,
  type CanvasFrameVariantProps,
} from "./canvas-frame.variants"
import type { CanvasFrameAspect, CanvasFrameProps } from "./canvas-frame.types"

const ZOOM_STEPS = [50, 75, 100, 125, 150, 200]

const DIMENSIONS: Record<CanvasFrameAspect, string> = {
  "16/9": "1920 × 1080",
  "4/3": "1600 × 1200",
  "1/1": "1200 × 1200",
  "9/16": "1080 × 1920",
}

const CORNER_POSITIONS = [
  "top-1.5 left-1.5",
  "top-1.5 right-1.5",
  "bottom-1.5 left-1.5",
  "right-1.5 bottom-1.5",
]

function stepZoom(current: number, direction: 1 | -1) {
  if (direction === 1) return ZOOM_STEPS.find((s) => s > current) ?? 200
  return [...ZOOM_STEPS].reverse().find((s) => s < current) ?? 50
}

function clampZoom(value: number) {
  return Math.min(200, Math.max(50, Math.round(value)))
}

function CanvasFrame({
  title = "Canvas frame",
  dimensions,
  aspect = "16/9",
  guides,
  defaultGuides = true,
  onGuidesChange,
  zoom,
  defaultZoom = 100,
  onZoomChange,
  disabled = false,
  children,
  className,
  variant,
  size: density,
  ...props
}: CanvasFrameProps & CanvasFrameVariantProps) {
  const [internalGuides, setInternalGuides] = React.useState(defaultGuides)
  const [internalZoom, setInternalZoom] = React.useState(() => clampZoom(defaultZoom))
  const currentGuides = guides ?? internalGuides
  const currentZoom = clampZoom(zoom ?? internalZoom)
  const resolvedDimensions = dimensions ?? DIMENSIONS[aspect]

  function selectGuides(next: boolean) {
    if (guides === undefined) setInternalGuides(next)
    onGuidesChange?.(next)
  }

  function selectZoom(next: number) {
    const clamped = clampZoom(next)
    if (zoom === undefined) setInternalZoom(clamped)
    onZoomChange?.(clamped)
  }

  return (
    <div
      data-slot="canvas-frame"
      className={cn(canvasFrameVariants({ variant, size: density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <FrameCorners size={16} weight="light" aria-hidden />
          </span>
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <Badge variant="outline" className="shrink-0 font-dotmatrix">
            {resolvedDimensions}
          </Badge>
        </span>

        <span className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="flex items-center gap-2">
            <span className="text-sm font-normal text-muted-foreground">Guides</span>
            <Switch
              size="sm"
              checked={currentGuides}
              disabled={disabled}
              aria-label="Guides"
              onCheckedChange={(value) => selectGuides(value === true)}
            />
          </span>
          <span className="flex items-center gap-1">
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Zoom canvas frame out"
              disabled={disabled || currentZoom <= 50}
              onClick={() => selectZoom(stepZoom(currentZoom, -1))}
              className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            >
              <Minus size={16} weight="light" aria-hidden />
            </Button>
            <span
              aria-live="polite"
              data-slot="canvas-frame-zoom-readout"
              className="w-11 text-center font-dotmatrix text-xs text-foreground tabular-nums"
            >
              {currentZoom}%
            </span>
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Zoom canvas frame in"
              disabled={disabled || currentZoom >= 200}
              onClick={() => selectZoom(stepZoom(currentZoom, 1))}
              className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            >
              <Plus size={16} weight="light" aria-hidden />
            </Button>
          </span>
        </span>
      </div>

      <div
        data-slot="canvas-frame-surface"
        className={cn(canvasFrameSurfaceVariants({ aspect }), "mt-3")}
      >
        <div
          data-slot="canvas-frame-content"
          className="absolute inset-0 flex items-center justify-center transition-transform duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
          style={{ transform: `scale(${currentZoom / 100})` }}
        >
          {children ?? (
            <span className="text-sm font-normal text-muted-foreground">Canvas frame</span>
          )}
        </div>

        <div
          aria-hidden="true"
          data-slot="canvas-frame-guides"
          data-state={currentGuides ? "open" : "closed"}
          className={cn(
            "pointer-events-none absolute inset-0 transition-[opacity,transform] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            currentGuides ? "opacity-100" : "scale-[0.99] opacity-0",
          )}
        >
          <div className="absolute inset-[5%] rounded-lg border border-brand/40" />
          <div className="absolute inset-[12%] rounded-lg border border-dashed border-brand/40" />
          <div className="absolute top-0 bottom-0 left-1/2 w-px -translate-x-1/2 bg-brand/30" />
          <div className="absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-brand/30" />
        </div>

        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          {CORNER_POSITIONS.map((position) => (
            <span
              key={position}
              data-slot="canvas-frame-corner"
              className={cn(
                "absolute size-2 rounded-full border border-border/60 bg-card",
                position,
              )}
            />
          ))}
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
        <span className="font-dotmatrix text-xs text-muted-foreground">
          GUIDES {currentGuides ? "ON" : "OFF"} · ASPECT {aspect}
        </span>
        <span className="font-dotmatrix text-xs text-muted-foreground">ZOOM {currentZoom}%</span>
      </div>
    </div>
  )
}

export { CanvasFrame }
