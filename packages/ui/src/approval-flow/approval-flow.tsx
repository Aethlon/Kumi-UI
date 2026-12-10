import { Check, Clock, Warning, X } from "@phosphor-icons/react"

import { AgentSurface, AgentSurfaceHeader } from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { approvalFlowVariants } from "./approval-flow.variants"
import type { ApprovalFlowProps, ApprovalFlowStepState } from "./approval-flow.types"

const STATE_LABEL: Record<ApprovalFlowStepState, string> = {
  done: "DONE",
  current: "CURRENT",
  upcoming: "UPCOMING",
  blocked: "BLOCKED",
  failed: "FAILED",
}

function StepGlyph({ state }: { state: ApprovalFlowStepState }) {
  if (state === "done") return <Check size={14} weight="light" aria-hidden />
  if (state === "failed") return <X size={14} weight="light" aria-hidden />
  if (state === "blocked") return <Warning size={14} weight="light" aria-hidden />
  if (state === "current") return <Clock size={14} weight="light" aria-hidden />
  return <span aria-hidden className="size-2 rounded-full bg-current opacity-50" />
}

function ApprovalFlow({
  steps,
  title = "Approval flow",
  subtitle,
  onAdvance,
  advanceLabel = "Advance step",
  density = "comfortable",
  className,
}: ApprovalFlowProps) {
  const done = steps.filter((s) => s.state === "done").length
  const percent = steps.length === 0 ? 0 : Math.round((done / steps.length) * 100)
  const hasCurrent = steps.some((s) => s.state === "current")

  return (
    <AgentSurface data-slot="approval-flow" aria-label={title} className={cn(approvalFlowVariants({ density }), className)}>
      <AgentSurfaceHeader
        icon={<Clock size={16} weight="light" aria-hidden className="text-foreground" />}
        title={title}
        subtitle={subtitle}
        right={<span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">{percent}%</span>}
      />
      <Progress value={percent} aria-label={`${percent}% of approval steps done`} />
      {steps.length === 0 ? (
        <p className="rounded-lg bg-muted/40 px-3 py-6 text-center text-sm font-normal text-muted-foreground">
          No approval steps defined for this request.
        </p>
      ) : (
        <ol className="relative flex flex-col">
          {steps.map((step, i) => (
            <li key={step.id} className="relative flex gap-3 pb-4 last:pb-0">
              {i < steps.length - 1 ? (
                <span aria-hidden className={cn("absolute top-8 left-3.5 h-[calc(100%-2rem)] w-px", step.state === "done" ? "bg-foreground/40" : "bg-border/45")} />
              ) : null}
              <span
                aria-hidden
                className={cn(
                  "z-10 grid size-7 shrink-0 place-items-center rounded-full border transition-colors duration-150 ease-[var(--ease-snappy)]",
                  step.state === "done" && "border-foreground bg-foreground text-background",
                  step.state === "current" && "border-brand bg-muted text-brand ring-3 ring-brand/20",
                  step.state === "upcoming" && "border-border/60 bg-card text-muted-foreground",
                  step.state === "blocked" && "border-rx-amber/50 bg-rx-amber/12 text-rx-amber",
                  step.state === "failed" && "border-rx-rose/50 bg-rx-rose/12 text-rx-rose",
                )}
              >
                <StepGlyph state={step.state} />
              </span>
              <div className="flex min-w-0 flex-1 items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className={cn("text-sm font-normal", step.state === "upcoming" ? "text-muted-foreground" : "text-foreground")}>{step.label}</p>
                  {step.description ? <p className="mt-0.5 text-xs font-normal text-muted-foreground">{step.description}</p> : null}
                </div>
                <span className="flex shrink-0 flex-col items-end gap-0.5">
                  <span className={cn("font-dotmatrix text-[0.6rem] tracking-wide", step.state === "failed" ? "text-rx-rose" : step.state === "blocked" ? "text-rx-amber" : step.state === "current" ? "text-brand" : "text-muted-foreground")}>
                    {STATE_LABEL[step.state]}
                  </span>
                  {step.time ? <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{step.time}</span> : null}
                </span>
              </div>
            </li>
          ))}
        </ol>
      )}
      {onAdvance && steps.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" onClick={onAdvance} disabled={!hasCurrent} className="gap-1">
            {advanceLabel}
          </Button>
          <p aria-live="polite" className="font-dotmatrix text-[0.65rem] tracking-widest text-muted-foreground uppercase">
            {percent === 100 ? "Flow complete" : `${done} of ${steps.length} steps done`}
          </p>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { ApprovalFlow }
