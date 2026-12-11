import type * as React from "react"
import { ArrowRightIcon as ArrowRight, ListChecksIcon as ListChecks } from "@kumi/icons"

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

/* Keyed value: remounting on a new reading replays a short eased rise. */
function LiveValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)_both]"
    >
      {value}
    </span>
  )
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
      data-status={aggregate}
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
          { label: "Completed", value: <LiveValue value={`${done}/${steps.length}`} /> },
          { label: "Blocked", value: <LiveValue value={blocked} /> },
          { label: "Failed", value: <LiveValue value={failed} /> },
        ]}
      />

      <Progress value={percent} aria-label={`${done} of ${steps.length} steps complete`} />

      {steps.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No plan steps yet.</p>
      ) : (
        <ol className="s02-list-in grid gap-1.5">
          {steps.map((step, idx) => {
            const mapped = PILL_MAP[step.status]
            return (
              <li
                key={step.id}
                data-status={step.status}
                className={cn(
                  "flex min-h-11 items-center gap-2.5 rounded-lg border border-border/25 px-2.5 py-2 transition-[background-color,color] duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                  step.status === "running" ? "bg-muted/70" : "bg-muted/30 hover:bg-muted/50",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid size-5 shrink-0 place-items-center rounded-md border border-border/35 bg-card font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums transition-[background-color,color,border-color] duration-200 ease-[var(--ease-snappy)]",
                    step.status === "running" && "border-brand/40 text-brand",
                    step.status === "done" && "border-rx-emerald/25 bg-rx-emerald/15 text-rx-emerald",
                    step.status === "failed" && "border-rx-rose/40 text-rx-rose",
                    step.status === "blocked" && "border-rx-amber/40 text-rx-amber",
                  )}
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
                <span
                  key={step.status}
                  className="shrink-0 [animation:s02-item-in_200ms_var(--ease-snappy)_both]"
                >
                  <AgentStatusPill status={mapped.pill} label={mapped.label} />
                </span>
                {onAdvanceStep ? (
                  <Button
                    type="button"
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`Advance step ${step.title}`}
                    onClick={() => onAdvanceStep(step.id)}
                    className="max-sm:size-11 shrink-0"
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
