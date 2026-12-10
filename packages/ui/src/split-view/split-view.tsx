import { useRef, useState } from "react"

import { cn } from "@kumi/utils"

import {
  splitDividerVariants,
  splitViewVariants,
  type SplitViewVariantProps,
} from "./split-view.variants"
import type { SplitViewProps } from "./split-view.types"

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min
  return Math.min(max, Math.max(min, value))
}

function SplitView({
  first,
  second,
  ratio,
  defaultRatio = 50,
  onRatioChange,
  min = 10,
  max = 90,
  disabled = false,
  separatorLabel = "Resize panes",
  orientation = "horizontal",
  variant,
  className,
  ...props
}: SplitViewProps & SplitViewVariantProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [uncontrolled, setUncontrolled] = useState(defaultRatio)
  const [dragging, setDragging] = useState(false)
  const value = clamp(ratio ?? uncontrolled, min, max)

  const setValue = (next: number) => {
    const clamped = clamp(Math.round(next), min, max)
    if (ratio === undefined) setUncontrolled(clamped)
    onRatioChange?.(clamped)
  }

  const effectiveAxis = (): "x" | "y" => {
    if (orientation === "vertical") return "y"
    try {
      return window.matchMedia?.("(min-width: 640px)").matches === false ? "y" : "x"
    } catch {
      return "x"
    }
  }

  const updateFromPointer = (clientX: number, clientY: number) => {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    if (effectiveAxis() === "x") {
      if (rect.width <= 0) return
      setValue(((clientX - rect.left) / rect.width) * 100)
    } else {
      if (rect.height <= 0) return
      setValue(((clientY - rect.top) / rect.height) * 100)
    }
  }

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return
    event.currentTarget.focus()
    try {
      event.currentTarget.setPointerCapture?.(event.pointerId)
    } catch {
      /* Pointer capture is a progressive enhancement for dragging. */
    }
    setDragging(true)
    updateFromPointer(event.clientX, event.clientY)
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return
    const step = event.shiftKey ? 10 : 1
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault()
        setValue(value + step)
        break
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault()
        setValue(value - step)
        break
      case "PageDown":
        event.preventDefault()
        setValue(value + 10)
        break
      case "PageUp":
        event.preventDefault()
        setValue(value - 10)
        break
      case "Home":
        event.preventDefault()
        setValue(min)
        break
      case "End":
        event.preventDefault()
        setValue(max)
        break
      default:
        break
    }
  }

  return (
    <div
      ref={containerRef}
      data-slot="split-view"
      data-orientation={orientation}
      className={cn(splitViewVariants({ orientation, variant }), className)}
      {...props}
    >
      <div
        data-slot="split-view-first"
        className={cn(
          "min-w-0 shrink-0 overflow-hidden",
          dragging
            ? "[transition:none]"
            : "transition-[flex-basis] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
        )}
        style={{ flexBasis: `${value}%` }}
      >
        {first}
      </div>
      <div
        role="separator"
        data-slot="split-view-divider"
        data-dragging={dragging || undefined}
        aria-label={separatorLabel}
        aria-orientation={orientation === "vertical" ? "horizontal" : "vertical"}
        aria-valuenow={Math.round(value)}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={`${Math.round(value)}%`}
        aria-disabled={disabled || undefined}
        tabIndex={disabled ? -1 : 0}
        title={separatorLabel}
        onPointerDown={handlePointerDown}
        onPointerMove={(event) => {
          if (dragging && !disabled) updateFromPointer(event.clientX, event.clientY)
        }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
        onKeyDown={handleKeyDown}
        className={cn(splitDividerVariants({ orientation, variant }))}
      >
        <span
          aria-hidden
          className={cn(
            "rounded-full bg-muted-foreground/50 transition-[background-color,width,height] duration-150 ease-[var(--ease-snappy)] group-hover/split-divider:bg-foreground data-[dragging=true]:bg-foreground motion-reduce:transition-none",
            orientation === "vertical"
              ? "h-px w-8 group-hover/split-divider:h-0.5"
              : "h-px w-8 group-hover/split-divider:h-0.5 sm:h-8 sm:w-px sm:group-hover/split-divider:h-8 sm:group-hover/split-divider:w-0.5",
          )}
          data-dragging={dragging || undefined}
        />
      </div>
      <div data-slot="split-view-second" className="min-w-0 flex-1 overflow-hidden">
        {second}
      </div>
    </div>
  )
}

export { SplitView }
