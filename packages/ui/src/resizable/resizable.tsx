import * as React from "react"
import { cn } from "@kumi/utils"

/* Match the breakpoint the flex direction switches at, so the divider knows
   whether it is a vertical (side-by-side) or horizontal (stacked) split. */
function useIsWide(): boolean {
  const [wide, setWide] = React.useState(() => {
    try {
      return (
        typeof window !== "undefined" &&
        typeof window.matchMedia === "function" &&
        window.matchMedia("(min-width: 640px)").matches
      )
    } catch {
      return true
    }
  })

  React.useEffect(() => {
    if (typeof window.matchMedia !== "function") return
    const query = window.matchMedia("(min-width: 640px)")
    const update = () => setWide(query.matches)
    update()
    query.addEventListener?.("change", update)
    return () => query.removeEventListener?.("change", update)
  }, [])

  return wide
}

function Resizable({
  left,
  right,
  defaultSplit = 42,
  split: splitProp,
  onSplitChange,
  minSplit = 20,
  maxSplit = 80,
  className,
}: {
  left: React.ReactNode
  right: React.ReactNode
  defaultSplit?: number
  /** Controlled split percentage (pane A). */
  split?: number
  onSplitChange?: (split: number) => void
  minSplit?: number
  maxSplit?: number
  className?: string
}) {
  const containerRef = React.useRef<HTMLDivElement>(null)
  const [internalSplit, setInternalSplit] = React.useState(defaultSplit)
  const [collapsed, setCollapsed] = React.useState(false)
  const [dragging, setDragging] = React.useState(false)
  const dragRef = React.useRef<{ pointerId: number; horizontal: boolean } | null>(null)
  const wide = useIsWide()

  const split = splitProp ?? internalSplit
  const effectiveSplit = collapsed ? 0 : split
  const clamp = (value: number) => Math.min(maxSplit, Math.max(minSplit, value))

  function commitSplit(next: number) {
    setCollapsed(false)
    if (splitProp === undefined) setInternalSplit(next)
    onSplitChange?.(next)
  }

  function updateFromPointer(clientX: number, clientY: number, horizontal: boolean) {
    const rect = containerRef.current?.getBoundingClientRect()
    if (!rect) return
    const span = horizontal ? rect.width : rect.height
    if (span <= 0) return
    const offset = horizontal ? clientX - rect.left : clientY - rect.top
    commitSplit(Math.round(clamp((offset / span) * 100)))
  }

  function handlePointerDown(event: React.PointerEvent<HTMLButtonElement>) {
    if (event.button !== 0 && event.pointerType === "mouse") return
    event.preventDefault()
    event.currentTarget.setPointerCapture?.(event.pointerId)
    dragRef.current = { pointerId: event.pointerId, horizontal: wide }
    setDragging(true)
  }

  function handlePointerMove(event: React.PointerEvent<HTMLButtonElement>) {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    updateFromPointer(event.clientX, event.clientY, drag.horizontal)
  }

  function handlePointerEnd(event: React.PointerEvent<HTMLButtonElement>) {
    if (!dragRef.current) return
    if (event.currentTarget.hasPointerCapture?.(event.pointerId)) {
      event.currentTarget.releasePointerCapture?.(event.pointerId)
    }
    dragRef.current = null
    setDragging(false)
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? 10 : 4
    const back = wide ? "ArrowLeft" : "ArrowUp"
    const forward = wide ? "ArrowRight" : "ArrowDown"
    if (event.key === "Enter") {
      event.preventDefault()
      setCollapsed((value) => !value)
    } else if (event.key === "Home") {
      event.preventDefault()
      commitSplit(minSplit)
    } else if (event.key === "End") {
      event.preventDefault()
      commitSplit(maxSplit)
    } else if (event.key === back) {
      event.preventDefault()
      commitSplit(Math.max(minSplit, effectiveSplit - step))
    } else if (event.key === forward) {
      event.preventDefault()
      commitSplit(Math.min(maxSplit, effectiveSplit + step))
    }
  }

  const paneTransition = cn(
    "transition-[flex-basis] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none",
    dragging && "transition-none",
  )

  return (
    <div
      ref={containerRef}
      data-slot="resizable"
      data-dragging={dragging || undefined}
      data-collapsed={collapsed || undefined}
      className={cn(
        "flex h-48 w-full max-w-2xl flex-col overflow-hidden rounded-2xl bg-card shadow-[var(--shadow-card)] sm:flex-row",
        className,
      )}
    >
      <div
        data-slot="resizable-pane"
        data-pane="a"
        className={cn("flex min-h-0 min-w-0 flex-col overflow-hidden", paneTransition)}
        style={{ flexBasis: `${effectiveSplit}%`, flexGrow: 0, flexShrink: 0 }}
      >
        <div
          aria-hidden={collapsed || undefined}
          inert={collapsed || undefined}
          className="min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain p-3.5"
        >
          <div className="mb-1 flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
            <span>PANE A</span>
            <span className="tabular-nums">{effectiveSplit}%</span>
          </div>
          {left}
        </div>
      </div>

      <button
        type="button"
        role="separator"
        aria-orientation={wide ? "vertical" : "horizontal"}
        aria-label="Resize panes"
        aria-valuemin={minSplit}
        aria-valuemax={maxSplit}
        aria-valuenow={effectiveSplit}
        aria-valuetext={`${effectiveSplit}% of pane A`}
        data-dragging={dragging || undefined}
        onDoubleClick={() => setCollapsed((value) => !value)}
        onKeyDown={handleKeyDown}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onLostPointerCapture={handlePointerEnd}
        className={cn(
          "group relative flex shrink-0 touch-none cursor-col-resize items-center justify-center bg-border/35 outline-none select-none",
          "transition-[background-color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
          "hover:bg-foreground/25 focus-visible:ring-3 focus-visible:ring-ring/50",
          "active:bg-foreground/35 data-dragging:bg-foreground/35",
          "max-sm:h-3 max-sm:w-full max-sm:cursor-row-resize sm:w-1.5",
          // A 44px invisible hit strip around the thin visible divider.
          "before:absolute before:top-0 before:left-1/2 before:h-full before:w-11 before:-translate-x-1/2 before:content-['']",
          "max-sm:before:top-1/2 max-sm:before:left-0 max-sm:before:h-11 max-sm:before:w-full max-sm:before:translate-x-0 max-sm:before:-translate-y-1/2",
        )}
      >
        <span
          aria-hidden
          className="h-6 w-0.5 rounded-full bg-muted-foreground/60 transition-transform duration-150 ease-[var(--ease-snappy)] group-hover:scale-y-110 group-active:scale-y-125 max-sm:h-0.5 max-sm:w-6 max-sm:group-hover:scale-x-110 max-sm:group-hover:scale-y-100"
        />
      </button>

      <div
        data-slot="resizable-pane"
        data-pane="b"
        className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden"
      >
        <div className="min-h-0 min-w-0 flex-1 overflow-auto overscroll-contain p-3.5">
          <div className="mb-1 flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
            <span>PANE B</span>
            <span className="tabular-nums">{100 - effectiveSplit}%</span>
          </div>
          {right}
        </div>
      </div>
    </div>
  )
}

export { Resizable }
