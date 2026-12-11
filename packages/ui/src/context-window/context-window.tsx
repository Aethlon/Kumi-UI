import { useState } from "react"

import { Button } from "../button/button"
import { CheckIcon } from "@kumi/icons"
import { cn } from "@kumi/utils"

interface ContextWindowSegment {
  id?: string
  label: string
  tokens: number
  color?: string
}

const TOTAL_CELLS = 216
const CELLS_PER_ROW = 36

const DEFAULT_PALETTE = [
  "var(--foreground)",
  "color-mix(in srgb, var(--foreground) 72%, var(--card))",
  "color-mix(in srgb, var(--foreground) 48%, var(--card))",
  "color-mix(in srgb, var(--foreground) 32%, var(--card))",
  "color-mix(in srgb, var(--foreground) 20%, var(--card))",
  "color-mix(in srgb, var(--foreground) 12%, var(--card))",
]

function formatTokens(value: number) {
  if (value >= 1_000_000)
    return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000)
    return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function segmentId(segment: ContextWindowSegment, index: number) {
  return segment.id ?? segment.label ?? String(index)
}

function ContextWindow({
  segments,
  total,
  onCompact,
  compactSegmentId,
  className,
}: {
  segments: ContextWindowSegment[]
  total: number
  onCompact?: (segmentId: string) => void
  compactSegmentId?: string
  className?: string
}) {
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [isolatedId, setIsolatedId] = useState<string | null>(null)
  const [compacted, setCompacted] = useState(false)

  const targetIndex = (() => {
    if (segments.length === 0) return -1
    if (compactSegmentId !== undefined) {
      const byId = segments.findIndex(
        (segment, index) => segmentId(segment, index) === compactSegmentId,
      )
      if (byId >= 0) return byId
    }
    const byLabel = segments.findIndex((segment) =>
      segment.label.toLowerCase().includes("conversation"),
    )
    if (byLabel >= 0) return byLabel
    let largest = 0
    segments.forEach((segment, index) => {
      if (segment.tokens > segments[largest].tokens) largest = index
    })
    return largest
  })()

  const effective = segments.map((segment, index) => {
    const tokens =
      compacted && index === targetIndex
        ? Math.round(Math.max(0, segment.tokens) * 0.4)
        : Math.max(0, segment.tokens)
    return {
      ...segment,
      id: segmentId(segment, index),
      tokens,
      color: segment.color ?? DEFAULT_PALETTE[index % DEFAULT_PALETTE.length],
    }
  })

  const used = effective.reduce((sum, segment) => sum + segment.tokens, 0)
  const percent = total > 0 ? Math.round((used / total) * 100) : 0
  const activeId = isolatedId ?? hoveredId

  /* Cells are laid out from cumulative boundaries so segments stay
     contiguous and compaction shifts later segments left. */
  const cellSegment: (string | null)[] = Array.from(
    { length: TOTAL_CELLS },
    () => null,
  )
  let cumulative = 0
  for (const segment of effective) {
    const start =
      total > 0
        ? Math.max(0, Math.min(TOTAL_CELLS, Math.round((cumulative / total) * TOTAL_CELLS)))
        : 0
    cumulative += segment.tokens
    const end =
      total > 0
        ? Math.max(start, Math.min(TOTAL_CELLS, Math.round((cumulative / total) * TOTAL_CELLS)))
        : start
    for (let cell = start; cell < end; cell += 1) {
      cellSegment[cell] = segment.id
    }
  }
  const colorById = new Map(effective.map((segment) => [segment.id, segment.color]))

  const summary = `Context window: ${formatTokens(used)} of ${formatTokens(total)} tokens used (${percent}%). ${effective
    .map((segment) => `${segment.label} ${formatTokens(segment.tokens)}`)
    .join(", ")}.`

  function compact() {
    if (targetIndex < 0 || compacted) return
    setCompacted(true)
    onCompact?.(effective[targetIndex].id)
  }

  return (
    <div
      data-slot="context-window"
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className="text-micro">Context window</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {formatTokens(used)} / {formatTokens(total)} · {percent}%
        </p>
        {targetIndex >= 0 ? (
          <Button
            variant="secondary"
            size="sm"
            className="ml-auto max-sm:min-h-11"
            disabled={compacted || effective[targetIndex].tokens === 0}
            onClick={compact}
            aria-label={`Compact ${effective[targetIndex].label} by 60%`}
          >
            {compacted ? (
              <>
                <CheckIcon className="text-foreground" />
                Compacted
              </>
            ) : (
              "Compact"
            )}
          </Button>
        ) : null}
      </div>

      <div
        role="img"
        aria-label={summary}
        className="grid gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${CELLS_PER_ROW}, minmax(0, 1fr))` }}
      >
        {cellSegment.map((segmentKey, index) => {
          const isActiveSegment =
            activeId !== null && segmentKey === activeId
          const dimmed = activeId !== null && !isActiveSegment
          return (
            <span
              key={index}
              aria-hidden
              className={cn(
                "s02-overlay-in aspect-square rounded-[2px] transition-[background-color,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                dimmed && "opacity-30",
                segmentKey === null && "bg-muted",
              )}
              style={{
                background: segmentKey ? colorById.get(segmentKey) : undefined,
                animationDelay: `${(index % CELLS_PER_ROW) * 8}ms`,
              }}
            />
          )
        })}
      </div>

      {effective.length > 0 ? (
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5">
          {effective.map((segment) => {
            const isolated = isolatedId === segment.id
            return (
              <li key={segment.id}>
                <button
                  type="button"
                  aria-pressed={isolated}
                  aria-label={`${segment.label}: ${formatTokens(segment.tokens)} tokens. ${isolated ? "Show all segments" : "Isolate this segment"}`}
                  onMouseEnter={() => setHoveredId(segment.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onFocus={() => setHoveredId(segment.id)}
                  onBlur={() => setHoveredId(null)}
                  onClick={() =>
                    setIsolatedId((previous) =>
                      previous === segment.id ? null : segment.id,
                    )
                  }
                  className={cn(
                    "inline-flex min-h-11 items-center gap-1.5 rounded-md px-2 text-xs font-normal text-muted-foreground transition-[color,background-color,transform] duration-200 ease-[var(--ease-snappy)] outline-none hover:bg-accent/60 hover:text-foreground active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 motion-reduce:transition-none motion-reduce:active:scale-100",
                    (isolated || hoveredId === segment.id) && "bg-accent/50 text-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className="size-2 shrink-0 rounded-[2px]"
                    style={{ background: segment.color }}
                  />
                  {segment.label}
                  <span className="font-dotmatrix">
                    {formatTokens(segment.tokens)}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

export { ContextWindow }
export type { ContextWindowSegment }
