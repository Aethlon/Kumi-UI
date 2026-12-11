"use client"

import * as React from "react"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import { swimlaneChartVariants, type SwimlaneChartVariantProps } from "./swimlane-chart.variants"
import type {
  SwimlaneBlockStatus,
  SwimlaneChartProps,
  SwimlaneDef,
} from "./swimlane-chart.types"

const STATUS_META: Record<SwimlaneBlockStatus, { label: string; block: string; badge: string }> = {
  complete: {
    label: "Complete",
    block: "bg-brand text-brand-foreground",
    badge: "text-rx-emerald",
  },
  active: {
    label: "Active",
    block: "bg-brand/60 text-brand-foreground",
    badge: "text-brand",
  },
  pending: {
    label: "Pending",
    block: "bg-muted text-muted-foreground ring-1 ring-border/35 ring-inset",
    badge: "text-muted-foreground",
  },
  blocked: {
    label: "Blocked",
    block: "bg-rx-rose/70 text-brand-foreground",
    badge: "text-rx-rose",
  },
}

const TICKS = [0, 0.25, 0.5, 0.75, 1]

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value))
}

/*
 * Swimlane chart - one row per lane with positioned work blocks. Blocks are
 * buttons named with lane, span and status; hovering or selecting a block
 * dims its peers, and the detail line repeats span/status as text. The lane
 * area scrolls horizontally inside the card so narrow screens never widen
 * the page.
 */
function SwimlaneChart({
  className,
  variant,
  size,
  lanes,
  blocks,
  label = "Schedule",
  min = 0,
  max = 100,
  formatValue = (v) => `${Math.round(v)}%`,
  selectedBlockId,
  onSelect,
  ...props
}: SwimlaneChartProps & SwimlaneChartVariantProps) {
  const span = Math.max(max - min, 1)
  const laneById = new Map(lanes.map((lane) => [lane.id, lane]))
  const visibleBlocks = blocks.filter((block) => laneById.has(block.laneId))

  const [internalSelected, setInternalSelected] = React.useState<string | undefined>(undefined)
  const [hoveredId, setHoveredId] = React.useState<string | null>(null)
  /* Blocks fade in once on mount (stagger capped at 240ms); cleared after
     the entrance so hover dimming stays immediate. */
  const [reducedOnMount] = React.useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  )
  const [entered, setEntered] = React.useState(reducedOnMount)
  const [settled, setSettled] = React.useState(reducedOnMount)
  React.useEffect(() => {
    if (entered) return
    const frame = window.requestAnimationFrame(() => setEntered(true))
    return () => window.cancelAnimationFrame(frame)
  }, [entered])
  React.useEffect(() => {
    if (!entered || settled) return
    const timer = window.setTimeout(() => setSettled(true), 520)
    return () => window.clearTimeout(timer)
  }, [entered, settled])
  const activeId = selectedBlockId ?? internalSelected
  const selectedBlock = visibleBlocks.find((block) => block.id === activeId)
  const selectedLane = selectedBlock ? laneById.get(selectedBlock.laneId) : undefined

  const pct = (value: number) => ((clamp(value, min, max) - min) / span) * 100

  const summary =
    visibleBlocks.length === 0
      ? `${label}. No scheduled blocks.`
      : `${label}. ${lanes.length} lanes, ${visibleBlocks.length} blocks.${
          selectedBlock
            ? ` Selected: ${selectedBlock.label} in ${selectedLane?.label ?? selectedBlock.laneId}, ${formatValue(selectedBlock.start)} to ${formatValue(selectedBlock.end)}.`
            : ""
        }`

  return (
    <div
      data-slot="swimlane-chart"
      role="figure"
      aria-label={summary}
      className={cn(swimlaneChartVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5">
        <span className="text-sm font-normal text-foreground">{label}</span>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {visibleBlocks.length} blocks / {lanes.length} lanes
        </span>
      </div>

      {lanes.length === 0 || visibleBlocks.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No scheduled blocks yet.</p>
      ) : (
        <>
          <div className="min-w-0 overflow-x-auto overscroll-x-contain">
            <div className="min-w-[30rem]">
              <div className="grid grid-cols-[7rem_minmax(0,1fr)] items-end gap-3 pb-1">
                <span aria-hidden />
                <div aria-hidden className="relative h-4">
                  {TICKS.map((fraction) => {
                    const value = min + span * fraction
                    return (
                      <span
                        key={fraction}
                        className={cn(
                          "absolute bottom-0 -translate-x-1/2 font-dotmatrix text-[0.6rem] whitespace-nowrap text-muted-foreground uppercase tabular-nums",
                          fraction === 0 && "translate-x-0",
                          fraction === 1 && "-translate-x-full",
                        )}
                        style={{ left: `${fraction * 100}%` }}
                      >
                        {formatValue(value)}
                      </span>
                    )
                  })}
                </div>
              </div>

              {lanes.map((lane: SwimlaneDef) => {
                const laneBlocks = visibleBlocks.filter((block) => block.laneId === lane.id)
                return (
                  <div
                    key={lane.id}
                    className="grid grid-cols-[7rem_minmax(0,1fr)] items-center gap-3 border-t border-border/35 py-2"
                  >
                    <div className="flex min-w-0 items-baseline gap-2 pr-1">
                      <span className="truncate text-sm font-normal text-foreground">{lane.label}</span>
                      <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                        {laneBlocks.length}
                      </span>
                    </div>
                    <div className="relative h-11 overflow-hidden rounded-lg bg-muted/30 sm:h-9">
                      {laneBlocks.map((block) => {
                        const status = block.status ?? "pending"
                        const left = pct(Math.min(block.start, block.end))
                        const width = Math.max(pct(Math.max(block.start, block.end)) - left, 0)
                        const isSelected = block.id === activeId
                        const dimmed =
                          (hoveredId !== null && hoveredId !== block.id) ||
                          (activeId !== undefined && !isSelected)
                        return (
                          <button
                            key={block.id}
                            type="button"
                            aria-pressed={isSelected}
                            aria-label={`${block.label}, ${lane.label}, ${formatValue(block.start)} to ${formatValue(block.end)}, ${STATUS_META[status].label.toLowerCase()}${
                              block.progress !== undefined ? `, ${block.progress}% complete` : ""
                            }`}
                            onClick={() => {
                              setInternalSelected(block.id)
                              onSelect?.(block, lane)
                            }}
                            onMouseEnter={() => setHoveredId(block.id)}
                            onMouseLeave={() => setHoveredId(null)}
                            onFocus={() => setHoveredId(block.id)}
                            onBlur={() => setHoveredId(null)}
                            className={cn(
                              "absolute top-1/2 h-11 -translate-y-1/2 overflow-hidden rounded-md px-2 text-left text-xs font-normal whitespace-nowrap outline-none transition-[opacity,background-color,transform] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.98] sm:h-6",
                              STATUS_META[status].block,
                              isSelected && "ring-2 ring-brand/70 ring-offset-1 ring-offset-card",
                            )}
                            style={{
                              left: `${left}%`,
                              width: `${width}%`,
                              minWidth: "1.75rem",
                              opacity: entered ? (dimmed ? 0.45 : 1) : 0,
                              transitionDelay:
                                entered && !settled
                                  ? `${Math.min(visibleBlocks.indexOf(block) * 30, 240)}ms`
                                  : undefined,
                            }}
                          >
                            <span className="block truncate">{block.label}</span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div
            data-slot="swimlane-chart-detail"
            data-open={selectedBlock ? true : undefined}
            className="grid grid-rows-[1fr] transition-[grid-template-rows,opacity] duration-200 ease-[var(--ease-smooth)] motion-reduce:transition-none"
          >
            <div className="min-h-0 min-w-0 overflow-hidden">
          {selectedBlock && selectedLane ? (
            <div
              key={selectedBlock.id}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 rounded-lg border border-border/35 bg-muted/30 px-3 py-2 s02-overlay-in"
            >
              <span className="text-sm font-normal text-foreground">{selectedBlock.label}</span>
              <span className="text-xs font-normal text-muted-foreground">{selectedLane.label}</span>
              <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                {formatValue(selectedBlock.start)} - {formatValue(selectedBlock.end)}
              </span>
              {selectedBlock.progress !== undefined ? (
                <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
                  {selectedBlock.progress}%
                </span>
              ) : null}
              <Badge variant="outline" className="ml-auto h-5 rounded-full px-2 py-0">
                <span
                  className={cn(
                    "text-micro leading-none",
                    STATUS_META[selectedBlock.status ?? "pending"].badge,
                  )}
                >
                  {STATUS_META[selectedBlock.status ?? "pending"].label}
                </span>
              </Badge>
            </div>
          ) : (
            <p className="text-xs font-normal text-muted-foreground">
              Select a block to see its lane, span and status.
            </p>
          )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export { SwimlaneChart }
