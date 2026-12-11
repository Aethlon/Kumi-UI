import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { LayersIcon as Stack } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { Switch } from "../switch/switch"

export const contextInspectorVariants = cva(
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

export type ContextInspectorVariantProps = VariantProps<typeof contextInspectorVariants>

export interface ContextInspectorSegment {
  id: string
  label: string
  tokens: number
  description?: string
  /** CSS color for the segment, e.g. "var(--rx-sky)". Defaults to brand. */
  color?: string
  enabled?: boolean
}

export interface ContextInspectorProps extends React.HTMLAttributes<HTMLDivElement> {
  segments: ContextInspectorSegment[]
  /** Total context window in tokens. */
  total: number
  title?: string
  onSegmentToggle?: (segmentId: string, enabled: boolean) => void
}

function formatTokens(value: number) {
  if (value >= 1_000_000) return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, "")}M`
  if (value >= 1000) return `${(value / 1000).toFixed(1).replace(/\.0$/, "")}K`
  return String(Math.round(value))
}

function ContextInspector({
  segments,
  total,
  title = "Context inspector",
  onSegmentToggle,
  variant,
  size,
  className,
  ...props
}: ContextInspectorProps & ContextInspectorVariantProps) {
  const [disabledIds, setDisabledIds] = React.useState<ReadonlySet<string>>(
    () => new Set(segments.filter((segment) => segment.enabled === false).map((segment) => segment.id)),
  )
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const activeSegments = segments.filter((segment) => !disabledIds.has(segment.id))
  const used = activeSegments.reduce((sum, segment) => sum + Math.max(0, segment.tokens), 0)
  const percent = total > 0 ? Math.min(100, Math.round((used / total) * 100)) : 0
  const warning = percent >= 80

  function toggle(segment: ContextInspectorSegment, enabled: boolean) {
    setDisabledIds((prev) => {
      const next = new Set(prev)
      if (enabled) next.delete(segment.id)
      else next.add(segment.id)
      return next
    })
    onSegmentToggle?.(segment.id, enabled)
  }

  return (
    <div data-slot="context-inspector" className={cn(contextInspectorVariants({ variant, size }), className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p className="flex min-w-0 items-center gap-1.5 text-sm font-normal text-foreground">
          <Stack size={16} weight="light" aria-hidden className="shrink-0 text-muted-foreground" />
          <span className="truncate">{title}</span>
        </p>
        <p aria-live="polite" className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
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
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={title}
        aria-valuetext={`${formatTokens(used)} of ${formatTokens(total)} tokens included (${percent}%)`}
        className="flex h-2.5 w-full overflow-hidden rounded-full bg-muted"
      >
        {activeSegments.map((segment, index) => (
          <span
            key={segment.id}
            data-slot="context-inspector-fill"
            data-ready={mounted ? "true" : "false"}
            title={`${segment.label}: ${formatTokens(segment.tokens)}`}
            className="h-full transition-[width] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none"
            style={{
              width: mounted ? `${total > 0 ? (segment.tokens / total) * 100 : 0}%` : 0,
              transitionDelay: `${Math.min(index * 40, 240)}ms`,
              background: segment.color ?? "var(--brand)",
            }}
          />
        ))}
      </div>

      {segments.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">No context segments.</p>
      ) : (
        <ul className="grid gap-1 overscroll-contain">
          {segments.map((segment, index) => {
            const enabled = !disabledIds.has(segment.id)
            const share = total > 0 ? Math.round((segment.tokens / total) * 100) : 0
            return (
              <li
                key={segment.id}
                data-enabled={enabled ? "true" : "false"}
                style={{ animationDelay: `${Math.min(index * 40, 240)}ms` }}
                className={cn(
                  "s02-reveal flex min-h-11 items-center gap-3 rounded-lg border border-transparent px-2 py-2 transition-[background-color,opacity] duration-200 ease-[var(--ease-snappy)] hover:bg-accent/60 sm:min-h-9",
                  !enabled && "opacity-55",
                )}
              >
                <span
                  aria-hidden
                  className="size-2 shrink-0 rounded-full transition-colors duration-200 ease-[var(--ease-snappy)]"
                  style={{ background: segment.color ?? "var(--brand)" }}
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-normal text-foreground">{segment.label}</span>
                  {segment.description ? (
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {segment.description}
                    </span>
                  ) : null}
                </span>
                <span className="shrink-0 text-right">
                  <span className="block font-dotmatrix text-xs text-foreground tabular-nums">
                    {formatTokens(segment.tokens)}
                  </span>
                  <span className="block font-dotmatrix text-[0.7rem] text-muted-foreground tabular-nums">
                    {share}%
                  </span>
                </span>
                <Switch
                  size="sm"
                  checked={enabled}
                  onCheckedChange={(next) => toggle(segment, next)}
                  aria-label={`Include ${segment.label}`}
                  className="after:-inset-y-4"
                />
              </li>
            )
          })}
        </ul>
      )}

      <p className="text-xs font-normal text-muted-foreground">
        <span className="font-dotmatrix tabular-nums text-foreground">
          {formatTokens(Math.max(0, total - used))} FREE
        </span>{" "}
        · toggled-off segments are excluded from the request.
      </p>
    </div>
  )
}

export { ContextInspector }
