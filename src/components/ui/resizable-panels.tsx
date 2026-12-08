import * as React from "react"

import { cn } from "@/lib/utils"

function ResizablePanelGroup({
  panels,
  defaultSplit = 50,
  min = 15,
  max = 85,
  orientation = "horizontal",
  className,
}: {
  panels: [React.ReactNode, React.ReactNode]
  defaultSplit?: number
  min?: number
  max?: number
  orientation?: "horizontal" | "vertical"
  className?: string
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [split, setSplit] = React.useState(defaultSplit)
  const clamp = (value: number) => Math.min(max, Math.max(min, value))
  const horizontal = orientation === "horizontal"

  function updateFromPointer(clientX: number, clientY: number) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const ratio = horizontal
      ? (clientX - rect.left) / rect.width
      : (clientY - rect.top) / rect.height
    setSplit(clamp(ratio * 100))
  }

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    event.preventDefault()
    const handle = event.currentTarget
    handle.setPointerCapture(event.pointerId)
    const move = (moveEvent: PointerEvent) =>
      updateFromPointer(moveEvent.clientX, moveEvent.clientY)
    const up = () => {
      handle.removeEventListener("pointermove", move)
      handle.removeEventListener("pointerup", up)
    }
    handle.addEventListener("pointermove", move)
    handle.addEventListener("pointerup", up)
  }

  function onKeyDown(event: React.KeyboardEvent) {
    const delta = event.key === "ArrowRight" || event.key === "ArrowDown" ? 2 : event.key === "ArrowLeft" || event.key === "ArrowUp" ? -2 : 0
    if (delta !== 0) {
      event.preventDefault()
      setSplit((current) => clamp(current + delta))
    }
  }

  return (
    <div
      ref={containerRef}
      data-slot="resizable-panel-group"
      data-orientation={orientation}
      className={cn(
        "flex w-full overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)]",
        horizontal ? "flex-row" : "flex-col",
        className,
      )}
    >
      <div
        data-slot="resizable-panel"
        className="min-w-0 overflow-auto p-4"
        style={{ flexBasis: `${split}%`, flexGrow: 0, flexShrink: 0 }}
      >
        {panels[0]}
      </div>
      <div
        role="separator"
        aria-orientation={horizontal ? "vertical" : "horizontal"}
        aria-valuenow={Math.round(split)}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-label="Resize panels"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onKeyDown={onKeyDown}
        className={cn(
          "group relative shrink-0 outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
          horizontal ? "w-1.5 cursor-col-resize" : "h-1.5 cursor-row-resize",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "absolute bg-border transition-colors duration-200 ease-[var(--ease-snappy)] group-hover:bg-brand",
            horizontal ? "inset-y-0 left-1/2 w-px -translate-x-1/2" : "inset-x-0 top-1/2 h-px -translate-y-1/2",
          )}
        />
      </div>
      <div
        data-slot="resizable-panel"
        className="min-w-0 flex-1 overflow-auto p-4"
      >
        {panels[1]}
      </div>
    </div>
  )
}

export { ResizablePanelGroup }
