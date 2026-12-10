import { ArrowRight, Compass } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import {
  orchestratorPanelVariants,
  type OrchestratorPanelVariantProps,
} from "./orchestrator-panel.variants"
import type { OrchestratorDelegation, OrchestratorPanelProps } from "./orchestrator-panel.types"

function aggregateStatus(delegations: OrchestratorDelegation[]) {
  if (delegations.some((d) => d.status === "failed")) return "failed" as const
  if (delegations.some((d) => d.status === "waiting")) return "waiting" as const
  if (delegations.some((d) => d.status === "running")) return "running" as const
  if (delegations.length > 0 && delegations.every((d) => d.status === "done")) return "done" as const
  if (delegations.some((d) => d.status === "paused")) return "paused" as const
  return "idle" as const
}

function OrchestratorPanel({
  title = "Orchestrator",
  subtitle,
  delegations,
  onAdvanceDelegation,
  variant,
  size,
  className,
}: OrchestratorPanelProps & OrchestratorPanelVariantProps) {
  const running = delegations.filter((d) => d.status === "running").length
  const waiting = delegations.filter((d) => d.status === "waiting").length
  const done = delegations.filter((d) => d.status === "done").length
  const percent = delegations.length > 0 ? Math.round((done / delegations.length) * 100) : 0
  const next = delegations.find((d) => d.status === "waiting" || d.status === "idle")

  return (
    <AgentSurface
      data-slot="orchestrator-panel"
      aria-label={title}
      className={cn(orchestratorPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Compass size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregateStatus(delegations)} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Delegated", value: delegations.length },
          { label: "Running", value: running },
          { label: "Done", value: done },
          { label: "Blocked", value: waiting },
        ]}
      />

      <Progress value={percent} aria-label={`${done} of ${delegations.length} delegations done`} />

      {delegations.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No delegations yet.</p>
      ) : (
        <ul className="grid gap-1.5">
          {delegations.map((delegation) => (
            <li
              key={delegation.id}
              className="flex items-center gap-2.5 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-normal text-foreground">{delegation.title}</p>
                <p className="flex min-w-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
                  <AgentMark
                    name={delegation.assignee}
                    size="sm"
                    active={delegation.status === "running"}
                    className="size-4 p-0.5"
                  />
                  <span className="truncate">{delegation.assignee}</span>
                  {delegation.dispatchedAt ? (
                    <span className="shrink-0 tabular-nums">· {delegation.dispatchedAt}</span>
                  ) : null}
                </p>
              </div>
              <AgentStatusPill status={delegation.status} />
              {onAdvanceDelegation ? (
                <Button
                  type="button"
                  size="icon-xs"
                  variant="ghost"
                  aria-label={`Advance delegation ${delegation.title}`}
                  onClick={() => onAdvanceDelegation(delegation.id)}
                >
                  <ArrowRight size={12} weight="light" aria-hidden />
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}

      {next ? (
        <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
          NEXT · {next.title.toUpperCase()}
        </p>
      ) : null}
    </AgentSurface>
  )
}

export { OrchestratorPanel }
