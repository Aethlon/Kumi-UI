import { Gauge } from "@phosphor-icons/react"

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
            <AgentStatusPill status="running" label={`${derived.length} METRIC${derived.length === 1 ? "" : "S"}`} />
          ) : undefined
        }
      />

      {derived.length > 0 ? (
        <AgentTelemetryStrip cells={derived} />
      ) : (
        <p className="rounded-lg bg-muted/40 px-3 py-2.5 text-sm font-normal text-muted-foreground">
          No metrics captured for this run yet.
        </p>
      )}
    </section>
  )
}

export { RunMetrics }
