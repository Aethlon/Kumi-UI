import * as React from "react"
import { Pulse } from "@phosphor-icons/react"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface LatencyBucket {
  hour: string
  p50: number
  p95: number
}

function LatencyRange({
  buckets,
  targetP95 = 900,
  title = "Latency p50–p95",
  subtitle,
  showTelemetry = true,
  className,
}: {
  buckets: LatencyBucket[]
  targetP95?: number
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [hoverIdx, setHoverIdx] = React.useState<number>(Math.max(0, buckets.length - 1))
  const maxMs = Math.max(targetP95 * 1.15, ...buckets.map((b) => b.p95), 100)
  const active = buckets[hoverIdx] ?? buckets[buckets.length - 1]
  const targetBottom = (targetP95 / maxMs) * 100
  const breaches = buckets.filter((b) => b.p95 > targetP95).length

  return (
    <AgentSurface
      data-slot="latency-range"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Pulse size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={breaches > 0 ? "waiting" : "done"}
            label={breaches > 0 ? `${breaches} Breach` : `≤ ${targetP95}ms`}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Bucket", value: active?.hour ?? "—" },
            { label: "P50", value: active ? `${active.p50}ms` : "—" },
            { label: "P95", value: active ? `${active.p95}ms` : "—" },
            { label: "SLA Target", value: `${targetP95}ms` },
          ]}
        />
      ) : null}

      <div className="relative flex h-32 items-end gap-1.5 pt-2">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 border-t border-dashed border-muted-foreground/50"
          style={{ bottom: `${targetBottom}%` }}
        />
        {buckets.map((bucket, idx) => {
          const bottomPct = (bucket.p50 / maxMs) * 100
          const heightPct = Math.max(6, ((bucket.p95 - bucket.p50) / maxMs) * 100)
          const overTarget = bucket.p95 > targetP95
          const isLatest = idx === buckets.length - 1
          const isFocused = idx === hoverIdx
          return (
            <button
              key={bucket.hour}
              type="button"
              onMouseEnter={() => setHoverIdx(idx)}
              onFocus={() => setHoverIdx(idx)}
              onClick={() => setHoverIdx(idx)}
              aria-label={`${bucket.hour}: p50 ${bucket.p50}ms, p95 ${bucket.p95}ms`}
              className="relative h-full flex-1 rounded outline-none focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              <span
                className={cn(
                  "absolute inset-x-1 rounded-sm transition-all duration-200",
                  isLatest || isFocused ? "bg-foreground" : "bg-foreground/45",
                  overTarget && "ring-1 ring-foreground/65",
                )}
                style={{
                  bottom: `${bottomPct}%`,
                  height: `${heightPct}%`,
                  backgroundImage: overTarget
                    ? "repeating-linear-gradient(-45deg, transparent, transparent 2px, color-mix(in srgb, var(--background) 35%, transparent) 2px, color-mix(in srgb, var(--background) 35%, transparent) 4px)"
                    : undefined,
                }}
              />
            </button>
          )
        })}
      </div>

      <div className="flex items-center justify-between font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
        <span>TARGET P95 ≤ {targetP95}MS</span>
        <span>{buckets.length}H WINDOW</span>
      </div>
    </AgentSurface>
  )
}

export { LatencyRange }
export type { LatencyBucket }
