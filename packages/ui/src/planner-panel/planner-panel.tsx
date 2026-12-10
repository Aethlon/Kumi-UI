import { ArrowRight, ListChecks } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { plannerPanelVariants, type PlannerPanelVariantProps } from "./planner-panel.variants"
import type { PlannerPanelProps, PlannerPanelStepStatus } from "./planner-panel.types"

const PILL_MAP: Record<
  PlannerPanelStepStatus,
  { pill: AgentPillStatus; label: string }
> = {
  pending: { pill: "idle", label: "Pending" },
  running: { pill: "running", label: "Running" },
  done: { pill: "done", label: "Done" },
  failed: { pill: "failed", label: "Failed" },
  blocked: { pill: "waiting", label: "Blocked" },
}

function PlannerPanel({
  title = "Plan",
  subtitle,
  steps,
  onAdvanceStep,
  variant,
  size,
  className,
}: PlannerPanelProps & PlannerPanelVariantProps) {
  const done = steps.filter((s) => s.status === "done").length
  const blocked = steps.filter((s) => s.status === "blocked").length
  const failed = steps.filter((s) => s.status === "failed").length
  const percent = steps.length > 0 ? Math.round((done / steps.length) * 100) : 0
  const aggregate: AgentPillStatus =
    failed > 0
      ? "failed"
      : blocked > 0
        ? "waiting"
        : steps.some((s) => s.status === "running")
          ? "running"
          : steps.length > 0 && done === steps.length
            ? "done"
            : "idle"

  return (
    <AgentSurface
      data-slot="planner-panel"
      aria-label={title}
      className={cn(plannerPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <ListChecks size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregate} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Completed", value: `${done}/${steps.length}` },
          { label: "Blocked", value: blocked },
          { label: "Failed", value: failed },
        ]}
      />

      <Progress value={percent} aria-label={`${done} of ${steps.length} steps complete`} />

      {steps.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No plan steps yet.</p>
      ) : (
        <ol className="grid gap-1.5">
          {steps.map((step, idx) => {
            const mapped = PILL_MAP[step.status]
            return (
              <li
                key={step.id}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg border border-border/25 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  step.status === "running" ? "bg-muted/70" : "bg-muted/30 hover:bg-muted/50",
                )}
              >
                <span
                  aria-hidden
                  className="grid size-5 shrink-0 place-items-center rounded-md border border-border/35 bg-card font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
                >
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p
                    className={cn(
                      "truncate text-sm font-normal",
                      step.status === "done" ? "text-muted-foreground" : "text-foreground",
                    )}
                  >
                    {step.title}
                  </p>
                  {step.owner ? (
                    <p className="flex min-w-0 items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
                      <AgentMark name={step.owner} size="sm" className="size-4 p-0.5" />
                      <span className="truncate">{step.owner}</span>
                    </p>
                  ) : null}
                </div>
                {step.meta ? (
                  <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
                    {step.meta}
                  </span>
                ) : null}
                <AgentStatusPill status={mapped.pill} label={mapped.label} />
                {onAdvanceStep ? (
                  <Button
                    type="button"
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`Advance step ${step.title}`}
                    onClick={() => onAdvanceStep(step.id)}
                  >
                    <ArrowRight size={12} weight="light" aria-hidden />
                  </Button>
                ) : null}
              </li>
            )
          })}
        </ol>
      )}
    </AgentSurface>
  )
}

export { PlannerPanel }
