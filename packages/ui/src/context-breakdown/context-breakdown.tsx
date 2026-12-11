import * as React from "react"
import { LayersIcon as Stack } from "@kumi/icons"

import { cn } from "@kumi/utils"

import {
  contextBreakdownVariants,
  type ContextBreakdownVariantProps,
} from "./context-breakdown.variants"
import type {
  ContextBreakdownProps,
  ContextBreakdownSegment,
  ContextBreakdownTone,
} from "./context-breakdown.types"

const TONE_BAR: Record<ContextBreakdownTone, string> = {
  brand: "bg-brand",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  muted: "bg-muted-foreground/45",
}

const TONE_DOT: Record<ContextBreakdownTone, string> = {
  brand: "bg-brand",
  sky: "bg-rx-sky",
  emerald: "bg-rx-emerald",
  amber: "bg-rx-amber",
  violet: "bg-rx-violet",
  cyan: "bg-rx-cyan",
  orange: "bg-rx-orange",
  muted: "bg-muted-foreground/60",
}

const TONES: ContextBreakdownTone[] = [
  "brand",
  "sky",
  "emerald",
  "amber",
  "violet",
  "cyan",
  "orange",
  "muted",
]

function toneFor(segment: ContextBreakdownSegment, index: number) {
  return segment.tone ?? TONES[index % TONES.length]
}

function formatCount(value: number) {
  return value.toLocaleString("en-US")
}

/*
 * ContextBreakdown — where the context window went. A stacked segment bar
 * mirrors the legend rows below it; selecting a segment (bar or row) shows
 * its detail line. Counts are always printed, never bar-only.
 */
function ContextBreakdown({
  segments,
  title = "Context breakdown",
  maxTokens,
  defaultSelectedId,
  selectedId,
  onSegmentSelect,
  className,
  variant,
  size = "md",
  ...props
}: ContextBreakdownProps & ContextBreakdownVariantProps) {
  const [internalId, setInternalId] = React.useState<string | null>(
    defaultSelectedId ?? segments[0]?.id ?? null,
  )
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const activeId = selectedId ?? internalId
  const active = segments.find((segment) => segment.id === activeId) ?? null
  const lastDetailRef = React.useRef<string | undefined>(undefined)
  React.useEffect(() => {
    if (active?.detail) lastDetailRef.current = active.detail
  }, [active?.detail])
  const lastDetail = lastDetailRef.current

  const total = segments.reduce((sum, segment) => sum + segment.tokens, 0)
  const window = maxTokens ?? total
  const usedPct = window > 0 ? Math.round((total / window) * 100) : 0

  function select(segment: ContextBreakdownSegment) {
    if (selectedId === undefined) setInternalId(segment.id)
    onSegmentSelect?.(segment)
  }

  return (
    <div
      data-slot="context-breakdown"
      className={cn(contextBreakdownVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Stack size={16} weight="light" className="text-muted-foreground" aria-hidden />
        <p className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
          {title}
        </p>
        <p className="font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          <span key={total} className="s02-reveal inline-block">
            {formatCount(total)} / {formatCount(window)} TOKENS · {usedPct}%
          </span>
        </p>
      </div>

      {segments.length === 0 ? (
        <p className="pt-3 text-sm font-normal text-muted-foreground">
          No context segments yet.
        </p>
      ) : (
        <>
          <div className="relative mt-3 h-11 w-full min-w-0 sm:h-9">
            <div
              aria-hidden
              className="absolute inset-x-0 top-1/2 flex h-2.5 -translate-y-1/2 overflow-hidden rounded-lg bg-muted"
            >
              {segments.map((segment, index) => {
                const tone = toneFor(segment, index)
                const width = total > 0 ? (segment.tokens / total) * 100 : 0
                const isActive = segment.id === active?.id
                return (
                  <span
                    key={segment.id}
                    data-slot="context-segment-fill"
                    data-ready={mounted ? "true" : "false"}
                    style={{
                      width: `${mounted ? width : 0}%`,
                      transitionDelay: `${Math.min(index * 40, 240)}ms`,
                    }}
                    className={cn(
                      "h-full min-w-1 shrink-0 transition-[width,filter,opacity] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                      TONE_BAR[tone],
                      isActive ? "opacity-100" : "opacity-75",
                    )}
                  />
                )
              })}
            </div>
            <div
              className="relative flex h-full w-full"
              role="group"
              aria-label="Context segments"
            >
              {segments.map((segment) => {
                const width = total > 0 ? (segment.tokens / total) * 100 : 0
                const isActive = segment.id === active?.id
                return (
                  <button
                    key={segment.id}
                    type="button"
                    aria-pressed={isActive}
                    aria-label={`${segment.label}: ${formatCount(segment.tokens)} tokens`}
                    onClick={() => select(segment)}
                    style={{ width: `${width}%` }}
                    className={cn(
                      "h-full min-w-1 shrink-0 rounded-md outline-none transition-[background-color] duration-200 ease-[var(--ease-snappy)] hover:bg-foreground/5 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:ring-inset active:bg-foreground/10",
                      isActive && "bg-foreground/10",
                    )}
                  />
                )
              })}
            </div>
          </div>

          <ul className="mt-3 grid gap-0.5 overscroll-contain" aria-label="Segment legend">
            {segments.map((segment, index) => {
              const tone = toneFor(segment, index)
              const pct = total > 0 ? Math.round((segment.tokens / total) * 100) : 0
              const isActive = segment.id === active?.id
              return (
                <li
                  key={segment.id}
                  style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                  className="s02-reveal"
                >
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => select(segment)}
                    className={cn(
                      "flex min-h-11 w-full min-w-0 items-center gap-2 rounded-lg px-2 py-1.5 text-left outline-none transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-8",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent/70 hover:text-foreground",
                    )}
                  >
                    <span
                      aria-hidden
                      key={isActive ? "active" : "idle"}
                      className={cn(
                        "size-2 shrink-0 rounded-lg transition-colors duration-200 ease-[var(--ease-snappy)]",
                        TONE_DOT[tone],
                        isActive && "s02-check-pop",
                      )}
                    />
                    <span className="min-w-0 flex-1 truncate text-sm font-normal">
                      {segment.label}
                    </span>
                    <span className="shrink-0 font-dotmatrix text-[0.65rem] tabular-nums">
                      {formatCount(segment.tokens)} · {pct}%
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>

          <div
            data-slot="context-detail"
            data-state={active?.detail ? "open" : "closed"}
            aria-hidden={!active?.detail}
            inert={!active?.detail}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
              active?.detail
                ? "[grid-template-rows:1fr] opacity-100"
                : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="overflow-hidden">
              <p
                key={active?.id}
                aria-live="polite"
                className="s02-reveal mt-2 rounded-lg bg-muted/60 px-2.5 py-2 text-xs font-normal text-muted-foreground"
              >
                {active?.detail ?? lastDetail}
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export { ContextBreakdown }
