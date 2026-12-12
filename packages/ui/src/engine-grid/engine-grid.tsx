import { cn } from "@kumi/utils"

import {
  engineGridCellVariants,
  engineGridDotVariants,
  engineGridVariants,
  type EngineGridVariantProps,
} from "./engine-grid.variants"
import type { EngineCell, EngineGridProps, EngineStatus } from "./engine-grid.types"

const STATUS_ORDER: EngineStatus[] = ["online", "running", "degraded", "offline"]

function summarize(engines: EngineCell[]) {
  const parts = STATUS_ORDER.map((status) => {
    const count = engines.filter((engine) => engine.status === status).length
    return count > 0 ? `${count} ${status}` : null
  }).filter((part): part is string => part !== null)
  return parts.join(" · ")
}

function telemetry(engine: EngineCell) {
  const parts: string[] = []
  if (typeof engine.latencyMs === "number" && Number.isFinite(engine.latencyMs)) {
    parts.push(`${Math.round(engine.latencyMs)} ms`)
  }
  if (engine.uptime) parts.push(engine.uptime)
  if (engine.meta) parts.push(engine.meta)
  return parts.join(" · ")
}

function EngineCellView({
  engine,
  size,
}: {
  engine: EngineCell
  size: "sm" | "md"
}) {
  return (
    <div
      role="listitem"
      data-engine-id={engine.id}
      data-status={engine.status}
      className={engineGridCellVariants({ size })}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          aria-hidden
          data-status-dot={engine.status}
          className={engineGridDotVariants({ tone: engine.status })}
        />
        <span className="min-w-0 truncate font-normal text-foreground">{engine.name}</span>
        <span className="sr-only">{engine.status}</span>
      </div>
      <p className="mt-1.5 truncate font-dotmatrix text-xs text-muted-foreground tabular-nums">
        {telemetry(engine) || engine.status}
      </p>
    </div>
  )
}

function EngineGrid({
  engines,
  title = "Engines",
  className,
  variant,
  size,
  ...props
}: EngineGridProps & EngineGridVariantProps) {
  if (!engines?.length) return null

  const density = size ?? "md"

  return (
    <div
      data-slot="engine-grid"
      className={cn(engineGridVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-4">
        <p className="min-w-0 truncate font-normal text-foreground">{title}</p>
        <p
          aria-live="polite"
          className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums"
        >
          {summarize(engines)}
        </p>
      </div>
      <div
        role="list"
        aria-label={title}
        className={cn(
          "grid grid-cols-2 sm:grid-cols-3",
          density === "sm" ? "gap-2" : "gap-2.5",
        )}
      >
        {engines.map((engine) => (
          <EngineCellView key={engine.id} engine={engine} size={density} />
        ))}
      </div>
    </div>
  )
}

export { EngineGrid }
