import * as React from "react"
import { ArrowsLeftRightIcon as ArrowsLeftRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { Slider } from "../slider/slider"
import { imageCompareVariants } from "./image-compare.variants"
import type { ImageCompareProps } from "./image-compare.types"

function clamp(value: number) {
  return Math.min(100, Math.max(0, value))
}

function ImageCompare({
  before,
  after,
  label = "Image comparison",
  defaultPosition = 50,
  position,
  onPositionChange,
  showLabels = true,
  aspect = "video",
  tone = "default",
  className,
  ...props
}: ImageCompareProps) {
  const [internalPosition, setInternalPosition] = React.useState(() => clamp(defaultPosition))
  const [dragging, setDragging] = React.useState(false)
  const stageRef = React.useRef<HTMLDivElement>(null)
  const value = clamp(position ?? internalPosition)

  const setValue = React.useCallback(
    (next: number) => {
      const clamped = clamp(next)
      if (position === undefined) setInternalPosition(clamped)
      onPositionChange?.(clamped)
    },
    [onPositionChange, position],
  )

  const updateFromPointer = (clientX: number) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect || rect.width === 0) return
    setValue(((clientX - rect.left) / rect.width) * 100)
  }

  return (
    <div
      data-slot="image-compare"
      className={cn(imageCompareVariants({ tone, aspect }), className)}
      {...props}
    >
      <div
        ref={stageRef}
        data-slot="image-compare-stage"
        role="img"
        aria-label={label}
        data-position={Math.round(value)}
        data-dragging={dragging || undefined}
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture?.(event.pointerId)
          setDragging(true)
          updateFromPointer(event.clientX)
        }}
        onPointerMove={(event) => {
          if (dragging) updateFromPointer(event.clientX)
        }}
        onPointerUp={(event) => {
          event.currentTarget.releasePointerCapture?.(event.pointerId)
          setDragging(false)
        }}
        onPointerCancel={() => setDragging(false)}
        className="relative w-full min-w-0 touch-none overflow-hidden rounded-lg border border-border/35 bg-muted select-none"
      >
        <img
          src={after.src}
          alt=""
          draggable={false}
          style={after.filter ? { filter: after.filter } : undefined}
          className="absolute inset-0 size-full object-cover"
        />
        <img
          src={before.src}
          alt=""
          draggable={false}
          style={{
            clipPath: `inset(0 ${100 - value}% 0 0)`,
            ...(before.filter ? { filter: before.filter } : {}),
          }}
          className="absolute inset-0 size-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-foreground"
          style={{ left: `${value}%` }}
        />
        <div
          aria-hidden="true"
          data-slot="image-compare-handle"
          className={cn(
            "pointer-events-none absolute top-1/2 z-10 inline-flex size-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border/35 bg-background text-foreground shadow-[var(--shadow-surface)] transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none motion-reduce:scale-100",
            dragging && "scale-110",
          )}
          style={{ left: `${value}%` }}
        >
          <ArrowsLeftRight size={16} weight="light" />
        </div>
        {showLabels ? (
          <>
            <Badge
              variant="secondary"
              className="s02-pop-in absolute top-2 left-2 z-10 max-w-[45%] truncate shadow-[var(--shadow-surface)] motion-reduce:animate-none"
            >
              {before.label ?? "Before"}
            </Badge>
            <Badge
              variant="secondary"
              className="s02-pop-in absolute top-2 right-2 z-10 max-w-[45%] truncate shadow-[var(--shadow-surface)] motion-reduce:animate-none"
            >
              {after.label ?? "After"}
            </Badge>
          </>
        ) : null}
      </div>

      <div className="flex min-w-0 items-center gap-3 px-0.5">
        <Slider
          aria-label="Comparison position"
          value={[value]}
          min={0}
          max={100}
          step={1}
          onValueChange={(next) => setValue(Array.isArray(next) ? (next[0] ?? 0) : next)}
          className="min-w-0 flex-1"
        />
        <span
          aria-live="polite"
          className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums"
        >
          {Math.round(value)}%
        </span>
      </div>
      <p className="sr-only">
        {before.alt} compared with {after.alt}. Use the slider or drag on the image to move the
        comparison.
      </p>
    </div>
  )
}

export { ImageCompare }
