import * as React from "react"

import { cn } from "@kumi/utils"

interface ToolActivityTool {
  name: string
  /** CSS color, token name (brand/sky/violet/…), or a Tailwind bg-… class. */
  color?: string
  /** calls per day, 0–8, one entry per day column */
  calls: number[]
}

type ToolActivityItem = ToolActivityTool

const PALETTE = [
  "var(--brand)",
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-amber)",
  "var(--rx-emerald)",
  "var(--rx-rose)",
  "var(--rx-cyan)",
  "var(--rx-teal)",
]

const NAMED_COLORS: Record<string, string> = {
  brand: "var(--brand)",
  teal: "var(--rx-teal)",
  sky: "var(--rx-sky)",
  emerald: "var(--rx-emerald)",
  lime: "var(--rx-lime)",
  amber: "var(--rx-amber)",
  orange: "var(--rx-orange)",
  rose: "var(--rx-rose)",
  cyan: "var(--rx-cyan)",
  violet: "var(--rx-violet)",
}

function clampCalls(value: number): number {
  if (!Number.isFinite(value)) return 0
  return Math.min(8, Math.max(0, Math.round(value)))
}

function resolveColor(color: string | undefined, index: number): string {
  if (!color) return PALETTE[index % PALETTE.length]
  const trimmed = color.trim()
  if (/^(#|var\(|rgb|oklch|hsl|color-mix\()/.test(trimmed)) return trimmed
  return NAMED_COLORS[trimmed.toLowerCase()] ?? trimmed
}

function ToolActivity({
  tools,
  days,
  title = "Tool activity",
  className,
}: {
  tools: ToolActivityTool[]
  /** day labels, or the number of day columns; defaults to the longest calls array */
  days?: string[] | number
  title?: string
  className?: string
}) {
  const [hovered, setHovered] = React.useState<string | null>(null)

  const columnCount =
    typeof days === "number"
      ? Math.max(0, Math.round(days))
      : Math.max(
          0,
          days?.length ?? 0,
          ...tools.map((tool) => tool.calls.length),
        )

  const dayLabels = Array.from({ length: columnCount }, (_, index) => {
    if (Array.isArray(days) && days[index]) return days[index]
    if (index === columnCount - 1) return "Today"
    return `-${columnCount - 1 - index}d`
  })

  const grandTotal = tools.reduce(
    (sum, tool) => sum + tool.calls.reduce((total, calls) => total + clampCalls(calls), 0),
    0,
  )

  const readout = hovered ?? "Hover or focus a day to inspect calls"

  return (
    <section
      data-slot="tool-activity"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p
          key={grandTotal}
          className="font-dotmatrix text-xs text-muted-foreground tabular-nums motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
        >
          {grandTotal.toLocaleString("en-US")} CALLS
        </p>
      </div>

      <p
        aria-live="polite"
        className="h-4 truncate font-dotmatrix text-xs text-muted-foreground tabular-nums"
      >
        {readout}
      </p>

      {tools.length === 0 || columnCount === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">
          No tool activity yet.
        </p>
      ) : (
        <div className="overflow-x-auto overscroll-contain pb-1">
          <div
            className="s02-list-in flex flex-col gap-2.5"
            style={{ minWidth: `calc(11rem + ${columnCount * 2.75}rem)` }}
          >
          {/* day header — "today" marker sits on the last column */}
          <div className="flex items-center gap-3" aria-hidden>
            <span className="w-28 shrink-0" />
            <div
              className="grid min-w-0 flex-1"
              style={{ gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))` }}
            >
              {dayLabels.map((label, index) => (
                <span
                  key={`${label}-${index}`}
                  className={cn(
                    "truncate text-center font-dotmatrix text-[0.6rem] tracking-widest uppercase",
                    index === columnCount - 1
                      ? "text-brand"
                      : "text-muted-foreground",
                  )}
                >
                  {index === columnCount - 1 ? "TODAY" : label}
                </span>
              ))}
            </div>
            <span className="w-10 shrink-0 text-right font-dotmatrix text-[0.6rem] tracking-widest text-muted-foreground uppercase">
              Total
            </span>
          </div>

          {tools.map((tool, toolIndex) => {
            const isClassColor = tool.color?.trim().startsWith("bg-") ?? false
            const color = resolveColor(tool.color, toolIndex)
            const total = tool.calls.reduce(
              (sum, calls) => sum + clampCalls(calls),
              0,
            )
            return (
              <div key={`${tool.name}-${toolIndex}`} className="flex items-center gap-3">
                <span className="w-28 shrink-0 truncate font-dotmatrix text-xs text-foreground">
                  {tool.name}
                </span>
                <div
                  className="grid min-w-0 flex-1 items-center"
                  style={{
                    gridTemplateColumns: `repeat(${columnCount}, minmax(0, 1fr))`,
                  }}
                >
                  {Array.from({ length: columnCount }, (_, dayIndex) => {
                    const calls = clampCalls(tool.calls[dayIndex] ?? 0)
                    const label = `${tool.name} · ${dayLabels[dayIndex]} · ${calls} ${
                      calls === 1 ? "call" : "calls"
                    }`
                    return (
                      <span key={dayIndex} className="flex justify-center">
                        <button
                          type="button"
                          aria-label={label}
                          title={label}
                          onMouseEnter={() => setHovered(label)}
                          onMouseLeave={() => setHovered(null)}
                          onFocus={() => setHovered(label)}
                          onBlur={() => setHovered(null)}
                          className="flex size-11 min-h-11 min-w-11 items-center justify-center rounded-full outline-none transition-transform duration-200 ease-[var(--ease-snappy)] hover:scale-110 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 motion-reduce:transition-none"
                        >
                          <span
                            aria-hidden
                            className={cn(
                              "size-2.5 rounded-full",
                              calls === 0 && !isClassColor && "bg-muted",
                              calls > 0 && isClassColor && tool.color,
                            )}
                            style={
                              calls === 0 || isClassColor
                                ? undefined
                                : {
                                    backgroundColor: color,
                                    opacity: 0.25 + (calls / 8) * 0.75,
                                  }
                            }
                          />
                        </button>
                      </span>
                    )
                  })}
                </div>
                <span
                  key={total}
                  className="w-10 shrink-0 text-right font-dotmatrix text-xs text-foreground tabular-nums motion-safe:animate-[s02-pop-in_200ms_var(--ease-smooth)] motion-reduce:animate-none"
                >
                  {total}
                </span>
              </div>
            )
          })}
          </div>
        </div>
      )}

      {tools.length > 0 ? (
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="Tools">
          {tools.map((tool, index) => {
            const isClassColor = tool.color?.trim().startsWith("bg-") ?? false
            return (
              <span
                key={`${tool.name}-legend-${index}`}
                className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground"
              >
                <span
                  aria-hidden
                  className={cn(
                    "size-2 shrink-0 rounded-full",
                    isClassColor ? tool.color : undefined,
                  )}
                  style={
                    isClassColor
                      ? undefined
                      : { backgroundColor: resolveColor(tool.color, index) }
                  }
                />
                {tool.name}
              </span>
            )
          })}
        </div>
      ) : null}
    </section>
  )
}

export { ToolActivity }
export type { ToolActivityItem, ToolActivityTool }
