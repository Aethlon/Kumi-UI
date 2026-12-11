import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { DatabaseIcon as Database, TriangleAlertIcon as Warning } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Badge } from "../badge/badge"

export const contextViewerVariants = cva(
  "flex w-full max-w-md flex-col gap-3 rounded-2xl border border-border/35 bg-card p-4 text-sm font-normal text-foreground shadow-[var(--shadow-card)]",
  {
    variants: {
      variant: {
        default: "",
        plain: "border-transparent bg-transparent p-0 shadow-none",
      },
      size: {
        sm: "gap-2 text-xs",
        default: "",
        lg: "gap-4",
      },
    },
    defaultVariants: { variant: "default", size: "default" },
  },
)

export type ContextViewerVariantProps = VariantProps<typeof contextViewerVariants>

export interface ContextViewerSegment {
  id: string
  label: string
  tokens: number
  /** CSS color for the segment, e.g. "var(--rx-sky)". Defaults to brand. */
  color?: string
}

export interface ContextViewerProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Total context window in tokens. */
  total: number
  /** Used tokens. Derived from `segments` when they are provided. */
  used?: number
  segments?: ContextViewerSegment[]
  label?: string
  /** Show the per-segment legend rows. Defaults to true. */
  showLegend?: boolean
  /** Percent at which the warning badge appears. Defaults to 80. */
  warningAt?: number
}

function formatTokens(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.max(0, Math.round(value)))
}

function ContextViewer({
  total,
  used: usedProp,
  segments,
  label = "Context used",
  showLegend = true,
  warningAt = 80,
  variant,
  size,
  className,
  ...props
}: ContextViewerProps & ContextViewerVariantProps) {
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const derivedUsed = segments
    ? segments.reduce((sum, segment) => sum + Math.max(0, segment.tokens), 0)
    : (usedProp ?? 0)
  const used = Math.max(0, derivedUsed)
  const percent = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
  const warning = percent >= warningAt
  const free = Math.max(0, total - used)

  return (
    <div data-slot="context-viewer" data-tone={warning ? "amber" : "brand"} className={cn(contextViewerVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Database size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{label}</span>
        </p>
        {warning ? (
          <Badge variant="outline" className="s02-reveal shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]">
            <Warning size={12} weight="light" aria-hidden className="text-rx-amber" />
            <span className="font-dotmatrix">NEAR FULL</span>
          </Badge>
        ) : (
          <Badge variant="outline" className="shrink-0 transition-colors duration-200 ease-[var(--ease-snappy)]">
            <span key={percent} className="s02-reveal inline-block font-dotmatrix tabular-nums">{percent}%</span>
          </Badge>
        )}
      </div>

      {/* Stacked segment bar, following the context-meter pattern. */}
      <div>
        <div className="flex items-baseline justify-between gap-3">
          <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
            {formatTokens(used)}
            <span className="text-muted-foreground/60"> / </span>
            {formatTokens(total)}
            <span
              key={percent}
              className={cn(
                "s02-reveal inline-block transition-colors duration-200 ease-[var(--ease-snappy)]",
                warning ? "text-rx-amber" : undefined,
              )}
            >
              {" "}· {percent}%
            </span>
          </span>
        </div>
        <div
          role="progressbar"
          aria-valuenow={percent}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={label}
          aria-valuetext={`${formatTokens(used)} of ${formatTokens(total)} tokens used (${percent}%)`}
          className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
        >
          {segments && segments.length > 0 ? (
            segments.map((segment, index) => (
              <span
                key={segment.id}
                data-slot="context-viewer-fill"
                data-ready={mounted ? "true" : "false"}
                title={`${segment.label}: ${formatTokens(segment.tokens)}`}
                className="h-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none"
                style={{
                  width: `${mounted && total > 0 ? (segment.tokens / total) * 100 : 0}%`,
                  transitionDelay: `${Math.min(index * 40, 240)}ms`,
                  background: segment.color ?? "var(--brand)",
                }}
              />
            ))
          ) : (
            <span
              data-slot="context-viewer-fill"
              data-ready={mounted ? "true" : "false"}
              className={cn(
                "h-full rounded-full transition-[width] duration-500 ease-[var(--ease-smooth)] motion-reduce:transition-none",
                warning ? "bg-rx-amber" : "bg-brand",
              )}
              style={{ width: `${mounted ? percent : 0}%` }}
            />
          )}
        </div>
      </div>

      <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {formatTokens(free)} FREE
        {warning ? (
          <span className="text-rx-amber"> · COMPACTION SOON</span>
        ) : null}
      </p>

      {showLegend && segments && segments.length > 0 ? (
        <ul className="grid gap-1.5 overscroll-contain border-t border-border/35 pt-3" aria-label="Context segments">
          {segments.map((segment, index) => {
            const share = total > 0 ? Math.round((segment.tokens / total) * 100) : 0
            return (
              <li
                key={segment.id}
                style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                className="s02-reveal flex min-w-0 items-center gap-2.5"
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]"
                  style={{ background: segment.color ?? "var(--brand)" }}
                />
                <span className="min-w-0 flex-1 truncate text-xs font-normal text-muted-foreground">
                  {segment.label}
                </span>
                <span className="shrink-0 font-dotmatrix text-xs text-foreground tabular-nums">
                  {formatTokens(segment.tokens)}
                </span>
                <span className="w-10 shrink-0 text-right font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
                  {share}%
                </span>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

export { ContextViewer }
