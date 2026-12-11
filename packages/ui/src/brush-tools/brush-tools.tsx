import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  EraserIcon as Eraser,
  PaintBrushIcon as PaintBrush,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Separator } from "../separator/separator"
import { Slider } from "../slider/slider"
import { Switch } from "../switch/switch"
import { brushToolsVariants, type BrushToolsVariantProps } from "./brush-tools.variants"
import type { BrushToolsProps } from "./brush-tools.types"

function BrushTools({
  title = "Brush",
  brushSize,
  defaultBrushSize = 44,
  onBrushSizeChange,
  hardness,
  defaultHardness = 80,
  onHardnessChange,
  eraser,
  defaultEraser = false,
  onEraserChange,
  onChange,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
  disabled = false,
  className,
  variant,
  size: density,
  ...props
}: BrushToolsProps & BrushToolsVariantProps) {
  const [internalSize, setInternalSize] = React.useState(defaultBrushSize)
  const [internalHardness, setInternalHardness] = React.useState(defaultHardness)
  const [internalEraser, setInternalEraser] = React.useState(defaultEraser)
  const eraserId = React.useId()

  const currentSize = brushSize ?? internalSize
  const currentHardness = hardness ?? internalHardness
  const currentEraser = eraser ?? internalEraser

  function commit(next: { size: number; hardness: number; eraser: boolean }) {
    if (brushSize === undefined) setInternalSize(next.size)
    if (hardness === undefined) setInternalHardness(next.hardness)
    if (eraser === undefined) setInternalEraser(next.eraser)
    onBrushSizeChange?.(next.size)
    onHardnessChange?.(next.hardness)
    onEraserChange?.(next.eraser)
    onChange?.(next)
  }

  const previewDiameter = Math.min(48, Math.max(8, currentSize))

  return (
    <div
      data-slot="brush-tools"
      className={cn(brushToolsVariants({ variant, size: density }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
            <PaintBrush size={16} weight="light" aria-hidden />
          </span>
          <span className="text-sm font-normal text-foreground">{title}</span>
        </span>
        <span className="flex items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Undo brush change"
            disabled={disabled || !canUndo}
            onClick={onUndo}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <ArrowCounterClockwise size={16} weight="light" aria-hidden />
          </Button>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Redo brush change"
            disabled={disabled || !canRedo}
            onClick={onRedo}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <ArrowClockwise size={16} weight="light" aria-hidden />
          </Button>
        </span>
      </div>

      <div className="mt-4 grid gap-4">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`${eraserId}-size`} className="text-sm font-normal text-foreground">
                Size
              </label>
              <span className="font-dotmatrix text-xs text-muted-foreground">{currentSize}PX</span>
            </div>
            <Slider
              id={`${eraserId}-size`}
              aria-label="Brush size"
              value={[currentSize]}
              min={4}
              max={120}
              step={2}
              disabled={disabled}
              onValueChange={(values) =>
                commit({
                  size: Array.isArray(values) ? (values[0] ?? currentSize) : currentSize,
                  hardness: currentHardness,
                  eraser: currentEraser,
                })
              }
              className="mt-2"
            />
          </div>
          <span
            aria-hidden="true"
            data-slot="brush-tools-preview"
            className="shrink-0 rounded-full border border-brand bg-brand/20 transition-[width,height,opacity] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            style={{
              width: previewDiameter,
              height: previewDiameter,
              opacity: 0.3 + (currentHardness / 100) * 0.7,
            }}
          />
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor={`${eraserId}-hardness`} className="text-sm font-normal text-foreground">
              Hardness
            </label>
            <span className="font-dotmatrix text-xs text-muted-foreground">{currentHardness}%</span>
          </div>
          <Slider
            id={`${eraserId}-hardness`}
            aria-label="Brush hardness"
            value={[currentHardness]}
            min={0}
            max={100}
            step={5}
            disabled={disabled}
            onValueChange={(values) =>
              commit({
                size: currentSize,
                hardness: Array.isArray(values) ? (values[0] ?? currentHardness) : currentHardness,
                eraser: currentEraser,
              })
            }
            className="mt-2"
          />
        </div>
      </div>

      <Separator className="my-4 bg-border/35" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="flex items-center gap-2.5">
          <Switch
            id={eraserId}
            size="sm"
            checked={currentEraser}
            disabled={disabled}
            onCheckedChange={(checked) =>
              commit({ size: currentSize, hardness: currentHardness, eraser: checked === true })
            }
          />
          <label htmlFor={eraserId} className="flex cursor-pointer items-center gap-1.5 text-sm font-normal text-foreground transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 pointer-coarse:min-h-11">
            <Eraser size={16} weight="light" aria-hidden className="text-muted-foreground" />
            Eraser
          </label>
        </span>
        <span aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground">
          Ø {currentSize}PX · HARD {currentHardness}%{currentEraser ? " · ERASE" : ""}
        </span>
      </div>
    </div>
  )
}

export { BrushTools }
