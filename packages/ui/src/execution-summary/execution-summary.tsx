import { CircleCheckIcon as CheckCircle } from "@kumi/icons"

import {
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

interface SummaryMetric {
  label: string
  value: string
}

function ExecutionSummary({
  title = "Execution summary",
  outcome = "complete",
  summary,
  metrics = [],
  className,
}: {
  title?: string
  outcome?: string
  summary?: string
  metrics?: SummaryMetric[]
  className?: string
}) {
  const pillStatus = outcome.toLowerCase().includes("fail")
    ? "failed"
    : outcome.toLowerCase().includes("wait")
      ? "waiting"
      : "done"
  const outcomeTone =
    pillStatus === "failed"
      ? "bg-rx-rose/12 text-rx-rose"
      : pillStatus === "waiting"
        ? "bg-rx-amber/12 text-rx-amber"
        : "bg-rx-emerald/12 text-rx-emerald"

  return (
    <AgentSurface
      data-slot="execution-summary"
      data-outcome={outcome}
      className={cn("s02-reveal max-w-md motion-reduce:animate-none", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span
            data-tone={pillStatus}
            className={cn(
              "grid size-7 shrink-0 place-items-center rounded-md transition-colors duration-200 ease-[var(--ease-snappy)]",
              outcomeTone,
            )}
          >
            <CheckCircle size={16} weight="light" aria-hidden />
          </span>
        }
        title={title}
        right={
          <span key={outcome} className="s02-check-pop inline-flex motion-reduce:animate-none">
            <AgentStatusPill status={pillStatus} label={outcome} />
          </span>
        }
      />
      {summary ? (
        <p key={summary} className="s02-reveal text-xs leading-relaxed text-muted-foreground motion-reduce:animate-none">
          {summary}
        </p>
      ) : null}
      {metrics.length > 0 ? (
        <AgentTelemetryStrip
          cells={metrics.map((m) => ({
            label: m.label,
            value: (
              <span key={m.value} className="s02-check-pop inline-block motion-reduce:animate-none">
                {m.value}
              </span>
            ),
          }))}
        />
      ) : null}
    </AgentSurface>
  )
}

export { ExecutionSummary }
export type { SummaryMetric }
