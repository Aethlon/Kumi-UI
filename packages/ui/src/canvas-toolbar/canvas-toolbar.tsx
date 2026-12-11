import * as React from "react"
import {
  ArrowClockwiseIcon as ArrowClockwise,
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CursorIcon as Cursor,
  DownloadSimpleIcon as DownloadSimple,
  EraserIcon as Eraser,
  FloppyDiskIcon as FloppyDisk,
  HandIcon as Hand,
  MinusIcon as Minus,
  PaintBrushIcon as PaintBrush,
  PlusIcon as Plus,
  SquareIcon as Square,
  TextTIcon as TextT,
  type IconComponent as PhosphorIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"
import { Button } from "../button/button"
import { Separator } from "../separator/separator"
import { ToggleGroup, ToggleGroupItem } from "../toggle-group/toggle-group"
import { canvasToolbarVariants, type CanvasToolbarVariantProps } from "./canvas-toolbar.variants"
import type { CanvasTool, CanvasToolbarProps } from "./canvas-toolbar.types"

const TOOLS: { value: CanvasTool; label: string; Icon: PhosphorIcon }[] = [
  { value: "select", label: "Select", Icon: Cursor },
  { value: "brush", label: "Brush", Icon: PaintBrush },
  { value: "eraser", label: "Eraser", Icon: Eraser },
  { value: "hand", label: "Pan canvas", Icon: Hand },
  { value: "text", label: "Text", Icon: TextT },
  { value: "shapes", label: "Shapes", Icon: Square },
]

const ZOOM_STEPS = [25, 50, 75, 100, 125, 150, 200, 300, 400]

function nextZoom(current: number, direction: 1 | -1) {
  if (direction === 1) {
    return ZOOM_STEPS.find((step) => step > current) ?? ZOOM_STEPS[ZOOM_STEPS.length - 1]
  }
  return [...ZOOM_STEPS].reverse().find((step) => step < current) ?? ZOOM_STEPS[0]
}

function CanvasToolbar({
  tool,
  defaultTool = "brush",
  onToolChange,
  zoom,
  defaultZoom = 100,
  onZoomChange,
  canUndo = false,
  canRedo = false,
  onUndo,
  onRedo,
  onSave,
  onExport,
  disabled = false,
  className,
  variant,
  size,
  ...props
}: CanvasToolbarProps & CanvasToolbarVariantProps) {
  const [internalTool, setInternalTool] = React.useState<CanvasTool>(defaultTool)
  const [internalZoom, setInternalZoom] = React.useState(defaultZoom)

  const currentTool = tool ?? internalTool
  const currentZoom = zoom ?? internalZoom

  function selectTool(next: CanvasTool) {
    if (tool === undefined) setInternalTool(next)
    onToolChange?.(next)
  }

  function selectZoom(next: number) {
    const clamped = Math.min(400, Math.max(25, Math.round(next)))
    if (zoom === undefined) setInternalZoom(clamped)
    onZoomChange?.(clamped)
  }

  return (
    <div
      role="toolbar"
      aria-label="Canvas tools"
      aria-orientation="horizontal"
      data-slot="canvas-toolbar"
      className={cn(canvasToolbarVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-2">
        <div className="flex min-w-0 flex-wrap items-center gap-1">
          <ToggleGroup
            aria-label="Canvas tool"
            variant="outline"
            size="sm"
            value={[currentTool]}
            disabled={disabled}
            onValueChange={(values) => {
              const next = values[0] as CanvasTool | undefined
              if (next) selectTool(next)
            }}
            className="flex-wrap"
          >
            {TOOLS.map(({ value, label, Icon }) => (
              <ToggleGroupItem
                key={value}
                value={value}
                aria-label={label}
                title={label}
                className="px-1.5 transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11 motion-reduce:transition-none"
              >
                <Icon size={16} weight="light" aria-hidden />
              </ToggleGroupItem>
            ))}
          </ToggleGroup>

          <Separator orientation="vertical" className="mx-1 hidden h-6 bg-border/35 sm:block" />

          <span className="flex items-center gap-1">
            <Button
              type="button"
              size="icon-sm"
              variant="ghost"
              aria-label="Undo"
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
              aria-label="Redo"
              disabled={disabled || !canRedo}
              onClick={onRedo}
              className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
            >
              <ArrowClockwise size={16} weight="light" aria-hidden />
            </Button>
          </span>
        </div>

        <div className="flex items-center gap-1">
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Zoom out"
            disabled={disabled || currentZoom <= 25}
            onClick={() => selectZoom(nextZoom(currentZoom, -1))}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <Minus size={16} weight="light" aria-hidden />
          </Button>
          <span
            aria-live="polite"
            className="w-11 text-center font-dotmatrix text-xs text-foreground tabular-nums"
          >
            {currentZoom}%
          </span>
          <Button
            type="button"
            size="icon-sm"
            variant="ghost"
            aria-label="Zoom in"
            disabled={disabled || currentZoom >= 400}
            onClick={() => selectZoom(nextZoom(currentZoom, 1))}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11 pointer-coarse:min-w-11"
          >
            <Plus size={16} weight="light" aria-hidden />
          </Button>
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={disabled || currentZoom === 100}
            onClick={() => selectZoom(100)}
            className="font-dotmatrix text-xs focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11"
          >
            FIT
          </Button>
        </div>

        <span className="ml-auto flex items-center gap-1">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={disabled}
            onClick={onSave}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11"
          >
            <FloppyDisk size={16} weight="light" aria-hidden />
            Save
          </Button>
          <Button
            type="button"
            size="sm"
            variant="secondary"
            disabled={disabled}
            onClick={onExport}
            className="focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] pointer-coarse:min-h-11"
          >
            <DownloadSimple size={16} weight="light" aria-hidden />
            Export
          </Button>
        </span>
      </div>
    </div>
  )
}

export { CanvasToolbar }
