import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import {
  orchestratorStatusVariants,
  type OrchestratorStatusVariantProps,
} from "./orchestrator-status.variants"
import type { OrchestratorStatusProps } from "./orchestrator-status.types"

/* Count/percent changes roll instead of swapping silently (contract §3). */
function RollValue({ value, suffix }: { value: number; suffix?: string }) {
  return (
    <span
      key={value}
      className="s02-pop-in inline-block [animation-duration:var(--duration-micro)] motion-reduce:animate-none"
    >
      {value}
      {suffix}
    </span>
  )
}

function OrchestratorStatus({
  name = "Orchestrator",
  role = "Delegation coordinator",
  status,
  activeDelegations,
  completedDelegations,
  queuedDelegations,
  progress,
  meta,
  variant,
  size,
  className,
}: OrchestratorStatusProps & OrchestratorStatusVariantProps) {
  const total = activeDelegations + completedDelegations + queuedDelegations
  const derived = total > 0 ? Math.round((completedDelegations / total) * 100) : 0
  const percent = Math.min(100, Math.max(0, progress ?? derived))

  return (
    <AgentSurface
      data-slot="orchestrator-status"
      aria-label={`${name} status`}
      className={cn(orchestratorStatusVariants({ variant, size }), "max-w-xl", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <AgentMark name={name} size="lg" active={status === "running"} />
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{name}</h3>
            <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">{role}</p>
          </div>
        </div>
        <AgentStatusPill
          status={status}
          className="transition-colors duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none"
        />
      </div>

      <AgentTelemetryStrip
        cells={[
          { label: "Active", value: <RollValue value={activeDelegations} /> },
          { label: "Completed", value: <RollValue value={completedDelegations} /> },
          { label: "Queued", value: <RollValue value={queuedDelegations} /> },
        ]}
      />

      <div className="flex items-center gap-3">
        <Progress
          value={percent}
          aria-label={`${completedDelegations} of ${total} delegations completed`}
          className="min-w-0 flex-1 [&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)] motion-reduce:[&_[data-slot=progress-indicator]]:transition-none"
        />
        <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">
          <RollValue value={percent} suffix="%" />
        </span>
      </div>

      {meta ? (
        <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {meta}
        </p>
      ) : null}
    </AgentSurface>
  )
}

export { OrchestratorStatus }
