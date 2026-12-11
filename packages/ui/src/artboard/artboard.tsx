import * as React from "react"
import { FrameIcon as FrameCorners, MinusIcon as Minus, PlusIcon as Plus } from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { artboardVariants, type ArtboardVariantProps } from "./artboard.variants"
import type { ArtboardProps } from "./artboard.types"

const ZOOM_STEPS = [25, 50, 75, 100, 125, 150, 200, 300, 400]

function stepZoom(current: number, direction: 1 | -1) {
  if (direction === 1) return ZOOM_STEPS.find((s) => s > current) ?? 400
  return [...ZOOM_STEPS].reverse().find((s) => s < current) ?? 25
}

function Artboard({
  title = "Artboard",
  dimensions = "1920 × 1080",
  rulers = true,
  zoom,
  defaultZoom = 100,
  onZoomChange,
  disabled = false,
  children,
  className,
  variant,
  size: density,
  ...props
}: ArtboardProps & ArtboardVariantProps) {
  const [internalZoom, setInternalZoom] = React.useState(defaultZoom)
  const currentZoom = zoom ?? internalZoom
  const canvasWidth = `${Math.min(100, Math.max(35, currentZoom))}%`

  function selectZoom(next: number) {
    const clamped = Math.min(400, Math.max(25, Math.round(next)))
    if (zoom === undefined) setInternalZoom(clamped)
    onZoomChange?.(clamped)
  }

  return (
    <div
      data-slot="artboard"
      data-zoom={currentZoom}
      className={cn(artboardVariants({ variant, size: density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <FrameCorners size={16} weight="light" aria-hidden />
          </span>
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <Badge variant="outline" className="font-dotmatrix">
            {dimensions}
          </Badge>
        </span>
        <span className="flex items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Zoom artboard out"
            disabled={disabled || currentZoom <= 25}
            onClick={() => selectZoom(stepZoom(currentZoom, -1))}
            className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Minus size={16} weight="light" aria-hidden />
          </Button>
          <span
            aria-live="polite"
            className="w-12 text-center font-dotmatrix text-xs text-foreground tabular-nums"
          >
            {currentZoom}%
          </span>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Zoom artboard in"
            disabled={disabled || currentZoom >= 400}
            onClick={() => selectZoom(stepZoom(currentZoom, 1))}
            className="min-h-11 min-w-11 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            <Plus size={16} weight="light" aria-hidden />
          </Button>
        </span>
      </div>

      <div className="mt-3 overflow-hidden rounded-xl border border-border/35">
        {rulers ? (
          <div
            aria-hidden="true"
            data-slot="artboard-ruler-top"
            className="s02-overlay-in relative h-6 border-b border-border/35 bg-muted/50 motion-reduce:animate-none"
          >
            {Array.from({ length: 25 }, (_, i) => (
              <span
                key={i}
                className="absolute bottom-0 w-px bg-border"
                style={{ left: `${i * 4}%`, height: i % 5 === 0 ? 10 : 5 }}
              />
            ))}
            {Array.from({ length: 5 }, (_, i) => (
              <span
                key={i}
                className="absolute top-0.5 font-dotmatrix text-[0.625rem] leading-none text-muted-foreground"
                style={{ left: `${i * 20 + 1}%` }}
              >
                {i * 480}
              </span>
            ))}
          </div>
        ) : null}

        <div className="flex min-w-0">
          {rulers ? (
            <div
              aria-hidden="true"
              data-slot="artboard-ruler-left"
              className="s02-overlay-in relative w-6 shrink-0 border-r border-border/35 bg-muted/50 motion-reduce:animate-none"
            >
              {Array.from({ length: 13 }, (_, i) => (
                <span
                  key={i}
                  className="absolute right-0 h-px bg-border"
                  style={{ top: `${i * (100 / 12)}%`, width: i % 3 === 0 ? 10 : 5 }}
                />
              ))}
            </div>
          ) : null}

          <div
            data-slot="artboard-surface"
            className="flex min-w-0 flex-1 items-center justify-center bg-muted/30 p-3 sm:p-6"
            style={{
              backgroundImage:
                "radial-gradient(circle, color-mix(in oklab, var(--border) 55%, transparent) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            <div
              data-slot="artboard-canvas"
              className="relative aspect-[16/10] shrink-0 overflow-hidden rounded-lg border border-border/60 bg-card shadow-[var(--shadow-card)] transition-[width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{ width: canvasWidth, maxWidth: 640 }}
            >
              {children ?? (
                <span className="flex h-full items-center justify-center text-sm font-normal text-muted-foreground">
                  Canvas
                </span>
              )}
              <span className="absolute bottom-2 left-2 font-dotmatrix text-[0.625rem] text-muted-foreground">
                {dimensions}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="font-dotmatrix text-xs text-muted-foreground">
          RULERS {rulers ? "ON" : "OFF"} · GRID 20PX
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-xs text-muted-foreground">
          {currentZoom !== 100 ? (
            <span
              aria-hidden
              data-slot="artboard-zoom-indicator"
              className="size-1.5 rounded-full bg-brand transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            />
          ) : null}
          ZOOM {currentZoom}%
        </span>
      </div>
    </div>
  )
}

export { Artboard }
