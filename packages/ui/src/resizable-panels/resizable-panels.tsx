import * as React from "react"

import { cn } from "@kumi/utils"

function ResizablePanelGroup({
  panels,
  defaultSplit = 50,
  split,
  onSplitChange,
  min = 15,
  max = 85,
  orientation = "horizontal",
  className,
}: {
  panels: [React.ReactNode, React.ReactNode]
  defaultSplit?: number
  /** Controlled split percentage; additive — uncontrolled `defaultSplit` still works. */
  split?: number
  onSplitChange?: (split: number) => void
  min?: number
  max?: number
  orientation?: "horizontal" | "vertical"
  className?: string
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [internalSplit, setInternalSplit] = React.useState(defaultSplit)
  const [dragging, setDragging] = React.useState(false)
  const clamp = (value: number) => Math.min(max, Math.max(min, value))
  const horizontal = orientation === "horizontal"
  const currentSplit = clamp(split ?? internalSplit)

  function applySplit(next: number) {
    const clamped = clamp(next)
    if (split === undefined) setInternalSplit(clamped)
    onSplitChange?.(clamped)
  }

  function updateFromPointer(clientX: number, clientY: number) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const ratio = horizontal
      ? (clientX - rect.left) / rect.width
      : (clientY - rect.top) / rect.height
    applySplit(ratio * 100)
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault()
    const handle = event.currentTarget
    handle.setPointerCapture(event.pointerId)
    setDragging(true)
    const move = (moveEvent: PointerEvent) =>
      updateFromPointer(moveEvent.clientX, moveEvent.clientY)
    const up = () => {
      setDragging(false)
      handle.removeEventListener("pointermove", move)
      handle.removeEventListener("pointerup", up)
      handle.removeEventListener("pointercancel", up)
    }
    handle.addEventListener("pointermove", move)
    handle.addEventListener("pointerup", up)
    handle.addEventListener("pointercancel", up)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "Home") {
      event.preventDefault()
      applySplit(min)
      return
    }
    if (event.key === "End") {
      event.preventDefault()
      applySplit(max)
      return
    }
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 2 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -2 : 0
    if (delta !== 0) {
      event.preventDefault()
      applySplit(currentSplit + delta)
    }
  }

  return (
    <div
      ref={containerRef}
      data-slot="resizable-panel-group"
      data-orientation={orientation}
      data-dragging={dragging || undefined}
      className={cn(
        "flex w-full overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        horizontal ? "flex-row" : "flex-col",
        className,
      )}
    >
      <div
        data-slot="resizable-panel"
        className={cn(
          "min-w-0 overflow-auto overscroll-contain p-4",
          !dragging &&
            "transition-[flex-basis] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
        )}
        style={{ flexBasis: `${currentSplit}%`, flexGrow: 0, flexShrink: 0 }}
      >
        {panels[0]}
      </div>
      <div
        role="separator"
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(currentSplit)}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuetext={`${Math.round(currentSplit)} percent`}
        aria-label="Resize panels"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        className={cn(
          "group relative z-10 shrink-0 touch-none outline-none focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset",
          horizontal ? "-mx-3.5 w-11 cursor-col-resize" : "-my-3.5 h-11 cursor-row-resize",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute bg-border transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)] group-hover:bg-brand group-focus-visible:bg-brand group-active:scale-125 motion-reduce:transition-none",
            horizontal ? "inset-y-0 left-1/2 w-px -translate-x-1/2" : "inset-x-0 top-1/2 h-px -translate-y-1/2",
          )}
        />
      </div>
      <div
        data-slot="resizable-panel"
        className="min-w-0 flex-1 overflow-auto overscroll-contain p-4"
      >
        {panels[1]}
      </div>
    </div>
  )
}

export { ResizablePanelGroup }
