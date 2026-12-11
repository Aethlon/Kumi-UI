import { GaugeIcon as Gauge } from "@kumi/icons"

import { AgentStatusPill, AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { cn } from "@kumi/utils"
import { runMetricsVariants, type RunMetricsVariantProps } from "./run-metrics.variants"
import type { RunMetricsProps } from "./run-metrics.types"

function formatCount(value: number | undefined, suffix = "") {
  if (value === undefined || !Number.isFinite(value)) return undefined
  return `${Math.max(0, Math.trunc(value)).toLocaleString("en-US")}${suffix}`
}

function RunMetrics({
  metrics,
  steps,
  tokens,
  cost,
  duration,
  title = "Run metrics",
  subtitle,
  className,
  variant,
  size,
  ...props
}: RunMetricsProps & RunMetricsVariantProps) {
  const derived = metrics ?? [
    ...(steps !== undefined ? [{ id: "steps", label: "Steps", value: formatCount(steps) ?? "0" }] : []),
    ...(tokens !== undefined ? [{ id: "tokens", label: "Tokens", value: formatCount(tokens) ?? "0" }] : []),
    ...(cost !== undefined ? [{ id: "cost", label: "Cost", value: cost }] : []),
    ...(duration !== undefined ? [{ id: "duration", label: "Duration", value: duration }] : []),
  ]

  // Remount the value on change so the delta gets a short opacity/translate
  // tween instead of snapping to the new number.
  const animatedCells = derived.map((cell, index) => ({
    ...cell,
    value: (
      <span
        key={
          typeof cell.value === "string" || typeof cell.value === "number"
            ? String(cell.value)
            : `cell-${index}`
        }
        className="inline-block motion-safe:animate-[s02-item-in_220ms_var(--ease-snappy)_both] motion-reduce:animate-none"
      >
        {cell.value}
      </span>
    ),
  }))

  return (
    <section
      data-slot="run-metrics"
      aria-label={title}
      className={cn(runMetricsVariants({ variant, size }), className)}
      {...props}
    >
      <AgentSurfaceHeader
        icon={<Gauge size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          derived.length > 0 ? (
            <span
              key={derived.length}
              className="inline-flex motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none"
            >
              <AgentStatusPill status="running" label={`${derived.length} METRIC${derived.length === 1 ? "" : "S"}`} />
            </span>
          ) : undefined
        }
      />

      {derived.length > 0 ? (
        <AgentTelemetryStrip className="s02-list-in" cells={animatedCells} />
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground motion-safe:animate-[s02-item-in_200ms_var(--ease-snappy)_both] motion-reduce:animate-none">
          No metrics captured for this run yet.
        </p>
      )}
    </section>
  )
}

export { RunMetrics }
