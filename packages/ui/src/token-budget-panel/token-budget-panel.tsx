import * as React from "react"
import { CoinsIcon as Coins } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"
import {
  tokenBudgetPanelVariants,
  type TokenBudgetPanelVariantProps,
} from "./token-budget-panel.variants"

export interface TokenBudgetSegment {
  label: string
  tokens: number
  /** CSS colour for the segment (a token var such as `var(--rx-sky)`). Defaults rotate through telemetry hues. */
  color?: string
}

export interface TokenBudgetPanelProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Panel heading. Defaults to "Token budget". */
  title?: string
  /** Token allocation segments; `used` is their sum. */
  segments: TokenBudgetSegment[]
  /** Total token allowance for the run. */
  limit: number
  /** Percent at which the status turns "Near limit". Defaults to 80. */
  warningAt?: number
}

const SEGMENT_FALLBACKS = ["var(--brand)", "var(--rx-sky)", "var(--rx-violet)", "var(--rx-emerald)", "var(--rx-amber)", "var(--rx-cyan)"] as const

const STATUS_DOT: Record<"within" | "near" | "over", string> = {
  within: "bg-rx-emerald",
  near: "bg-rx-amber",
  over: "bg-rx-rose",
}

/* Keyed values remount on change so the new reading settles in with a 240ms
   eased tween; reduced motion swaps it in place. */
const ROLL =
  "inline-block tabular-nums motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none"

/* Data-viz entrance: segments grow from zero once on mount, staggered by 40ms
   (≤240ms total). Reduced motion renders the final widths immediately. */
function useMountedBar() {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => {
    if (typeof window === "undefined") return undefined
    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduced || typeof window.requestAnimationFrame !== "function") {
      setMounted(true)
      return undefined
    }
    const frame = window.requestAnimationFrame(() => setMounted(true))
    return () => window.cancelAnimationFrame(frame)
  }, [])
  return mounted
}

function formatTokens(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function TokenBudgetPanel({
  title = "Token budget",
  segments,
  limit,
  warningAt = 80,
  variant,
  size,
  className,
  ...props
}: TokenBudgetPanelProps & TokenBudgetPanelVariantProps) {
  const mounted = useMountedBar()
  const safeLimit = Math.max(0, limit)
  const used = segments.reduce((sum, segment) => sum + Math.max(0, segment.tokens), 0)
  const percent = safeLimit > 0 ? Math.round((used / safeLimit) * 100) : 0
  const remaining = safeLimit - used
  const status = used > safeLimit ? "over" : percent >= warningAt ? "near" : "within"
  const statusLabel = status === "over" ? "Over budget" : status === "near" ? "Near limit" : "Within budget"

  const stats = [
    { label: "USED", value: formatTokens(used), tone: "text-foreground" },
    { label: "LIMIT", value: formatTokens(safeLimit), tone: "text-foreground" },
    { label: "REMAINING", value: formatTokens(Math.abs(remaining)), tone: status === "over" ? "text-rx-rose" : "text-foreground" },
    { label: "USED %", value: `${percent}%`, tone: status === "near" ? "text-rx-amber" : status === "over" ? "text-rx-rose" : "text-foreground" },
  ]

  return (
    <div data-slot="token-budget-panel" data-status={status} className={cn(tokenBudgetPanelVariants({ variant, size }), className)} {...props}>
      <div className="flex min-w-0 items-start justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Coins size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <Badge
          variant="outline"
          className={cn(
            "shrink-0 gap-1.5 font-dotmatrix text-[0.65rem] tracking-widest uppercase transition-colors duration-200 motion-reduce:transition-none",
            status === "over" && "text-rx-rose",
            status === "near" && "text-rx-amber",
          )}
        >
          <span aria-hidden className={cn("size-1.5 shrink-0 rounded-full transition-colors duration-200", STATUS_DOT[status])} />
          <span>{statusLabel}</span>
        </Badge>
      </div>

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={title}
        aria-valuetext={`${formatTokens(used)} of ${formatTokens(safeLimit)} tokens used (${percent}%)`}
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
      >
        {segments.map((segment, index) => {
          const share = safeLimit > 0 ? (Math.max(0, segment.tokens) / safeLimit) * 100 : 0
          return (
            <span
              key={`${segment.label}-${index}`}
              title={`${segment.label}: ${formatTokens(segment.tokens)}`}
              className="h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
              style={{
                width: `${mounted ? share : 0}%`,
                transitionDelay: mounted ? `${Math.min(index, 6) * 40}ms` : undefined,
                background: segment.color ?? SEGMENT_FALLBACKS[index % SEGMENT_FALLBACKS.length],
              }}
            />
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="min-w-0 rounded-lg border border-border/35 bg-muted/40 px-2 py-1.5">
            <p className="font-dotmatrix text-[0.6rem] tracking-widest whitespace-nowrap text-muted-foreground uppercase">{stat.label}</p>
            <p className={cn("truncate font-dotmatrix text-sm tabular-nums", stat.tone)}>
              <span key={stat.value} className={ROLL}>
                {stat.value}
              </span>
            </p>
          </div>
        ))}
      </div>

      {segments.length > 0 ? (
        <ul className="s02-list-in grid gap-1">
          {segments.map((segment, index) => {
            const share = used > 0 ? Math.round((Math.max(0, segment.tokens) / used) * 100) : 0
            return (
              <li key={`${segment.label}-${index}`} className="flex min-w-0 items-center gap-2 text-xs font-normal text-muted-foreground">
                <span aria-hidden className="size-2 shrink-0 rounded-full" style={{ background: segment.color ?? SEGMENT_FALLBACKS[index % SEGMENT_FALLBACKS.length] }} />
                <span className="min-w-0 flex-1 truncate">{segment.label}</span>
                <span className="shrink-0 font-dotmatrix tabular-nums">{formatTokens(segment.tokens)}</span>
                <span className="shrink-0 font-dotmatrix text-muted-foreground/70 tabular-nums">{share}%</span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="motion-safe:animate-[s02-item-in_240ms_var(--ease-snappy)_both] motion-reduce:animate-none text-sm font-normal text-muted-foreground">
          No segments recorded yet.
        </p>
      )}
    </div>
  )
}
export { TokenBudgetPanel }
