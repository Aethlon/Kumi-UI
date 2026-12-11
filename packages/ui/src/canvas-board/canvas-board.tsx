import * as React from "react"

import { resolveIcon, useIconPack } from "@kumi/icons"
import { cn } from "@kumi/utils"

import { canvasBoardVariants, type CanvasBoardVariantProps } from "./canvas-board.variants"
import type { CanvasBoardNodeProps, CanvasBoardProps } from "./canvas-board.types"

type CanvasBoardContextValue = {
  selectedId: string | null
  disabled: boolean
  onSelect: (id: string) => void
}

const CanvasBoardContext = React.createContext<CanvasBoardContextValue | null>(null)

function CanvasBoard({
  label,
  meta,
  dotted = true,
  showReadout = true,
  selectedId: selectedIdProp,
  defaultSelectedId = null,
  onSelectedChange,
  disabled = false,
  variant,
  size,
  className,
  children,
  ...props
}: CanvasBoardProps & CanvasBoardVariantProps) {
  const [internalSelectedId, setInternalSelectedId] = React.useState<string | null>(
    defaultSelectedId,
  )
  const selectedId = selectedIdProp !== undefined ? selectedIdProp : internalSelectedId
  const pack = useIconPack()
  const LayoutGridGlyph = resolveIcon("layout-grid", pack)

  const selectNode = React.useCallback(
    (id: string) => {
      if (disabled) return
      if (selectedIdProp === undefined) setInternalSelectedId(id)
      onSelectedChange?.(id)
    },
    [disabled, onSelectedChange, selectedIdProp],
  )

  const contextValue = React.useMemo<CanvasBoardContextValue>(
    () => ({ selectedId, disabled, onSelect: selectNode }),
    [disabled, selectNode, selectedId],
  )

  const showHeader = Boolean(label || meta || showReadout)

  return (
    <CanvasBoardContext.Provider value={contextValue}>
      <div
        data-slot="canvas-board"
        data-selected-id={selectedId ?? undefined}
        className={cn(canvasBoardVariants({ variant, size }), className)}
        {...props}
      >
        {showHeader ? (
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 pb-3">
            <span className="flex min-w-0 items-center gap-2">
              <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/35 bg-muted/50 text-muted-foreground">
                <LayoutGridGlyph size={16} aria-hidden />
              </span>
              {label ? (
                <span className="truncate font-dotmatrix text-xs text-muted-foreground uppercase">
                  {label}
                </span>
              ) : null}
            </span>
            <span className="flex min-w-0 items-center gap-3">
              {meta ? (
                <span className="truncate font-dotmatrix text-xs text-muted-foreground">
                  {meta}
                </span>
              ) : null}
              {showReadout ? (
                <span
                  key={selectedId ?? "none"}
                  aria-live="polite"
                  data-slot="canvas-board-readout"
                  className="s02-pop-in shrink-0 font-dotmatrix text-xs text-foreground tabular-nums [animation-duration:var(--duration-tooltip-in)] motion-reduce:animate-none"
                >
                  SELECTED / {selectedId ?? "NONE"}
                </span>
              ) : null}
            </span>
          </div>
        ) : null}
        <div
          data-slot="canvas-board-surface"
          className={cn(
            "s02-list-in relative flex min-h-0 flex-1 flex-wrap content-start gap-2 overflow-hidden rounded-lg border border-border/35 p-3",
            variant === "quiet" && "border-transparent",
          )}
          style={
            dotted
              ? {
                  backgroundImage:
                    "radial-gradient(color-mix(in srgb, var(--foreground) 13%, transparent) 1px, transparent 1px)",
                  backgroundSize: "20px 20px",
                }
              : undefined
          }
        >
          {children}
        </div>
      </div>
    </CanvasBoardContext.Provider>
  )
}

function CanvasBoardNode({
  nodeId,
  label,
  description,
  x,
  y,
  className,
  style,
  disabled,
  onClick,
  children,
  ...props
}: CanvasBoardNodeProps) {
  const context = React.useContext(CanvasBoardContext)
  const pack = useIconPack()
  const CheckGlyph = resolveIcon("check", pack)
  const selected = context?.selectedId === nodeId
  const positioned = x !== undefined && y !== undefined

  return (
    <button
      type="button"
      data-slot="canvas-board-node"
      data-selected={selected || undefined}
      aria-pressed={selected}
      disabled={disabled || context?.disabled}
      onClick={(event) => {
        context?.onSelect(nodeId)
        onClick?.(event)
      }}
      className={cn(
        "inline-flex max-w-full items-center gap-2 rounded-lg border border-border/35 bg-card px-3 py-2 text-left text-sm font-normal text-foreground shadow-[var(--shadow-surface)] transition-[background-color,border-color,transform,color] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 motion-safe:hover:-translate-y-0.5 motion-safe:active:translate-y-0 motion-safe:active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 data-[selected=true]:border-brand data-[selected=true]:bg-accent max-sm:min-h-11",
        positioned && "absolute",
        className,
      )}
      style={positioned ? { left: `${x}%`, top: `${y}%`, ...style } : style}
      {...props}
    >
      <span className="flex min-w-0 flex-col">
        <span className="truncate">{label ?? children}</span>
        {description ? (
          <span className="truncate font-dotmatrix text-xs text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      {selected ? (
        <CheckGlyph
          size={16}
          aria-hidden
          className="s02-check-pop shrink-0 text-brand"
        />
      ) : null}
    </button>
  )
}

export { CanvasBoard, CanvasBoardNode }
