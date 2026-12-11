import * as React from "react"
import {
  ArrowCounterClockwiseIcon as ArrowCounterClockwise,
  CropIcon as Crop,
  ImageIcon,
} from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { imageCropperVariants, type ImageCropperVariantProps } from "./image-cropper.variants"
import type { ImageCropAspect, ImageCropRect, ImageCropperProps } from "./image-cropper.types"

const ASPECT_OPTIONS: { value: ImageCropAspect; label: string; ratio: number | null }[] = [
  { value: "free", label: "Free", ratio: null },
  { value: "square", label: "1:1", ratio: 1 },
  { value: "4:3", label: "4:3", ratio: 4 / 3 },
  { value: "16:9", label: "16:9", ratio: 16 / 9 },
  { value: "3:2", label: "3:2", ratio: 3 / 2 },
]

const DEFAULT_CROP: ImageCropRect = { x: 15, y: 15, width: 60, height: 55 }
const MIN_WIDTH = 12
const MIN_HEIGHT = 12

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max)
}

function clampCrop(crop: ImageCropRect): ImageCropRect {
  const width = clamp(crop.width, MIN_WIDTH, 100)
  const height = clamp(crop.height, MIN_HEIGHT, 100)
  return {
    width,
    height,
    x: clamp(crop.x, 0, 100 - width),
    y: clamp(crop.y, 0, 100 - height),
  }
}

function cropForAspect(crop: ImageCropRect, aspect: ImageCropAspect, stageAspect: number): ImageCropRect {
  const option = ASPECT_OPTIONS.find((item) => item.value === aspect)
  if (!option || !option.ratio) return crop
  const centerX = crop.x + crop.width / 2
  const centerY = crop.y + crop.height / 2
  const height = clamp((crop.width * stageAspect) / option.ratio, MIN_HEIGHT, 100)
  return clampCrop({ x: centerX - crop.width / 2, y: centerY - height / 2, width: crop.width, height })
}

function ImageCropper({
  className,
  src,
  alt = "",
  label = "Crop image",
  description = "Drag the crop box, or focus it and use the arrow keys. Hold Shift with the arrows to resize.",
  aspect: aspectProp,
  defaultAspect = "free",
  crop: cropProp,
  defaultCrop = DEFAULT_CROP,
  disabled = false,
  showReadout = true,
  onAspectChange,
  onCropChange,
  variant,
  size,
  ...props
}: ImageCropperProps & ImageCropperVariantProps) {
  const stageRef = React.useRef<HTMLDivElement | null>(null)
  const dragRef = React.useRef<{ startX: number; startY: number; crop: ImageCropRect } | null>(null)
  const [internalAspect, setInternalAspect] = React.useState<ImageCropAspect>(defaultAspect)
  const [internalCrop, setInternalCrop] = React.useState<ImageCropRect>(() => clampCrop(defaultCrop))
  const [dragging, setDragging] = React.useState(false)
  const aspect = aspectProp ?? internalAspect
  const crop = cropProp ? clampCrop(cropProp) : internalCrop
  const labelId = React.useId()
  const hintId = React.useId()

  function stageAspect(): number {
    const rect = stageRef.current?.getBoundingClientRect()
    if (rect && rect.width > 0 && rect.height > 0) return rect.width / rect.height
    return 4 / 3
  }

  function commitCrop(next: ImageCropRect) {
    const clamped = clampCrop(next)
    if (cropProp === undefined) setInternalCrop(clamped)
    onCropChange?.(clamped)
  }

  function handleAspect(next: ImageCropAspect) {
    if (disabled) return
    if (aspectProp === undefined) setInternalAspect(next)
    onAspectChange?.(next)
    commitCrop(cropForAspect(crop, next, stageAspect()))
  }

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (disabled) return
    setDragging(true)
    dragRef.current = {
      startX: event.clientX,
      startY: event.clientY,
      crop,
    }
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      /* Pointer capture is an enhancement; drag still tracks on the box. */
    }
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const drag = dragRef.current
    if (disabled || !drag || !stageRef.current) return
    const rect = stageRef.current.getBoundingClientRect()
    const width = rect.width || 400
    const height = rect.height || 300
    commitCrop({
      ...drag.crop,
      x: drag.crop.x + ((event.clientX - drag.startX) / width) * 100,
      y: drag.crop.y + ((event.clientY - drag.startY) / height) * 100,
    })
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current) return
    setDragging(false)
    dragRef.current = null
    try {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    } catch {
      /* Capture may already have been released by the browser. */
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (disabled) return
    const step = event.shiftKey ? 0 : 2
    const resizeStep = event.shiftKey ? 2 : 0
    let handled = true
    if (event.key === "ArrowLeft") {
      commitCrop({ ...crop, x: crop.x - step, width: crop.width + resizeStep })
    } else if (event.key === "ArrowRight") {
      commitCrop({ ...crop, x: crop.x + step, width: crop.width - resizeStep })
    } else if (event.key === "ArrowUp") {
      commitCrop({ ...crop, y: crop.y - step, height: crop.height + resizeStep })
    } else if (event.key === "ArrowDown") {
      commitCrop({ ...crop, y: crop.y + step, height: crop.height - resizeStep })
    } else {
      handled = false
    }
    if (handled) event.preventDefault()
  }

  function handleReset() {
    if (disabled) return
    if (aspectProp === undefined) setInternalAspect(defaultAspect)
    onAspectChange?.(defaultAspect)
    commitCrop(cropForAspect(clampCrop(defaultCrop), defaultAspect, stageAspect()))
  }

  const readout = `X ${Math.round(crop.x)}% · Y ${Math.round(crop.y)}% · W ${Math.round(crop.width)}% · H ${Math.round(crop.height)}%`

  return (
    <div data-slot="image-cropper" className={cn(imageCropperVariants({ variant, size }), className)} {...props}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span id={labelId} className="inline-flex items-center gap-2 text-sm font-normal text-foreground">
          <Crop size={16} weight="light" aria-hidden className="text-muted-foreground" />
          {label}
        </span>
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Crop aspect ratio">
          {ASPECT_OPTIONS.map((option) => (
            <Button
              key={option.value}
              type="button"
              size="xs"
              variant={aspect === option.value ? "secondary" : "ghost"}
              aria-pressed={aspect === option.value}
              disabled={disabled}
              onClick={() => handleAspect(option.value)}
              className="min-h-11 touch-manipulation px-2.5 font-dotmatrix transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-8"
            >
              {option.label}
            </Button>
          ))}
        </div>
      </div>

      <div
        ref={stageRef}
        data-slot="image-cropper-stage"
        className="relative h-72 w-full touch-none overflow-hidden rounded-lg border border-border/35 bg-background"
      >
        {src ? (
          <img src={src} alt={alt} draggable={false} className="absolute inset-0 h-full w-full object-cover" />
        ) : (
          <div className="absolute inset-0 grid place-items-center bg-muted/40">
            <div className="flex flex-col items-center gap-2 text-muted-foreground">
              <ImageIcon size={32} weight="light" aria-hidden />
              <span className="text-xs font-normal">No image loaded</span>
            </div>
          </div>
        )}
        <div
          data-slot="image-cropper-box"
          data-dragging={dragging || undefined}
          role="group"
          tabIndex={disabled ? -1 : 0}
          aria-labelledby={labelId}
          aria-describedby={hintId}
          aria-label={`${label} area`}
          aria-roledescription="crop area"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={handleKeyDown}
          style={{ left: `${crop.x}%`, top: `${crop.y}%`, width: `${crop.width}%`, height: `${crop.height}%` }}
          className={cn(
            "absolute touch-none rounded-md border-2 border-brand bg-brand/10 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
            // Honest dragging: the box follows the pointer 1:1 (no
            // transition) while dragging; keyboard steps and aspect
            // changes tween the box geometry on release / commit.
            dragging
              ? "cursor-grabbing transition-none"
              : "cursor-move transition-[left,top,width,height] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
            disabled && "cursor-not-allowed opacity-60",
          )}
        >
          <span aria-hidden className="absolute inset-y-0 left-1/3 w-px bg-brand/50" />
          <span aria-hidden className="absolute inset-y-0 left-2/3 w-px bg-brand/50" />
          <span aria-hidden className="absolute inset-x-0 top-1/3 h-px bg-brand/50" />
          <span aria-hidden className="absolute inset-x-0 top-2/3 h-px bg-brand/50" />
          <span aria-hidden className="absolute -top-1 -left-1 size-2.5 rounded-sm bg-brand" />
          <span aria-hidden className="absolute -top-1 -right-1 size-2.5 rounded-sm bg-brand" />
          <span aria-hidden className="absolute -bottom-1 -left-1 size-2.5 rounded-sm bg-brand" />
          <span aria-hidden className="absolute -right-1 -bottom-1 size-2.5 rounded-sm bg-brand" />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p id={hintId} className="min-w-0 flex-1 text-xs font-normal text-muted-foreground">
          {description}
        </p>
        {showReadout ? (
          <span aria-live="polite" className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
            {readout}
          </span>
        ) : null}
      </div>
      <div>
        <Button type="button" variant="ghost" size="sm" className="min-h-11 touch-manipulation transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none active:scale-[0.98] sm:min-h-9" disabled={disabled} onClick={handleReset}>
          <ArrowCounterClockwise data-icon="inline-start" aria-hidden />
          Reset crop
        </Button>
      </div>
    </div>
  )
}

export { ImageCropper }
