import * as React from "react"
import { cn } from "@kumi/utils"

function Resizable({
  left,
  right,
  defaultSplit = 42,
  minSplit = 20,
  maxSplit = 80,
  className,
}: {
  left: React.ReactNode
  right: React.ReactNode
  defaultSplit?: number
  minSplit?: number
  maxSplit?: number
  className?: string
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [split, setSplit] = React.useState(defaultSplit)
  const [collapsed, setCollapsed] = React.useState(false)

  function updateFromPointer(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect || rect.width <= 0) return
    const pct = ((clientX - rect.left) / rect.width) * 100
    setCollapsed(false)
    setSplit(Math.round(Math.min(maxSplit, Math.max(minSplit, pct))))
  }

  const effectiveSplit = collapsed ? 0 : split

  return (
    <div
      ref={containerRef}
      data-slot="resizable"
      className={cn(
        "flex h-48 w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] sm:flex-row",
        className,
      )}
    >
      <div
        className="overflow-auto p-3.5 transition-[width] duration-150"
        style={{
          width: collapsed ? 0 : `${effectiveSplit}%`,
          display: collapsed ? "none" : undefined,
        }}
      >
        <div className="mb-1 flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span>PANE A</span>
          <span>{split}%</span>
        </div>
        {left}
      </div>

      <button
        type="button"
        role="separator"
        aria-orientation="vertical"
        aria-label="Resize panes"
        aria-valuemin={minSplit}
        aria-valuemax={maxSplit}
        aria-valuenow={split}
        onDoubleClick={() => setCollapsed((c) => !c)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") setSplit((s) => Math.max(minSplit, s - 4))
          else if (e.key === "ArrowRight") setSplit((s) => Math.min(maxSplit, s + 4))
          else if (e.key === "Enter") setCollapsed((c) => !c)
        }}
        onPointerDown={(e) => {
          const handle = e.currentTarget
          handle.setPointerCapture?.(e.pointerId)
          const onMove = (ev: PointerEvent) => updateFromPointer(ev.clientX)
          const onUp = () => {
            window.removeEventListener("pointermove", onMove)
            window.removeEventListener("pointerup", onUp)
          }
          window.addEventListener("pointermove", onMove)
          window.addEventListener("pointerup", onUp)
        }}
        className="group relative flex shrink-0 cursor-col-resize items-center justify-center bg-border/35 hover:bg-foreground/30 focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:outline-none max-sm:h-3 max-sm:w-full max-sm:cursor-row-resize sm:w-1.5"
      >
        <span aria-hidden className="h-6 w-0.5 rounded-full bg-muted-foreground/60 max-sm:h-0.5 max-sm:w-6" />
      </button>

      <div className="min-w-0 flex-1 overflow-auto p-3.5">
        <div className="mb-1 flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span>PANE B</span>
          <span>{100 - effectiveSplit}%</span>
        </div>
        {right}
      </div>
    </div>
  )
}

export { Resizable }
