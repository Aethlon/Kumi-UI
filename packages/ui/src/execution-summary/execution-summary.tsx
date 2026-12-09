import { CheckCircle } from "@phosphor-icons/react"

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

  return (
    <AgentSurface
      data-slot="execution-summary"
      className={cn("max-w-md", className)}
    >
      <AgentSurfaceHeader
        icon={<CheckCircle size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        right={<AgentStatusPill status={pillStatus} label={outcome} />}
      />
      {summary ? (
        <p className="text-xs leading-relaxed text-muted-foreground">{summary}</p>
      ) : null}
      {metrics.length > 0 ? (
        <AgentTelemetryStrip
          cells={metrics.map((m) => ({ label: m.label, value: m.value }))}
        />
      ) : null}
    </AgentSurface>
  )
}

export { ExecutionSummary }
export type { SummaryMetric }
