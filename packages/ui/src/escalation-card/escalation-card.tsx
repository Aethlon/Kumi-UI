import * as React from "react"
import {
  ArrowUpRightIcon as ArrowUpRight,
  ChevronLeftIcon as CaretLeft,
  CheckIcon as Check,
  SirenIcon as Siren,
  TriangleAlertIcon as Warning,
} from "@kumi/icons"

import { AgentSurface, AgentSurfaceHeader, AgentTelemetryStrip } from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import { escalationCardVariants } from "./escalation-card.variants"
import type { EscalationCardProps, EscalationSeverity } from "./escalation-card.types"

const SEVERITY_STYLE: Record<EscalationSeverity, { pill: string; tile: string; label: string }> = {
  low: { pill: "bg-rx-sky/12 text-rx-sky ring-rx-sky/30", tile: "bg-rx-sky/12 text-rx-sky", label: "LOW" },
  medium: { pill: "bg-rx-amber/12 text-rx-amber ring-rx-amber/30", tile: "bg-rx-amber/12 text-rx-amber", label: "MEDIUM" },
  high: { pill: "bg-rx-orange/12 text-rx-orange ring-rx-orange/30", tile: "bg-rx-orange/12 text-rx-orange", label: "HIGH" },
  critical: { pill: "bg-rx-rose/12 text-rx-rose ring-rx-rose/30", tile: "bg-rx-rose/12 text-rx-rose", label: "CRITICAL" },
}

type Phase = "pending" | "acknowledged" | "escalated"

function EscalationCard({
  title,
  detail,
  severity = "medium",
  runId,
  agent,
  escalatedAt,
  assignee,
  reason,
  onAcknowledge,
  onEscalate,
  onUndo,
  density = "comfortable",
  className,
}: EscalationCardProps) {
  const [phase, setPhase] = React.useState<Phase>("pending")
  const style = SEVERITY_STYLE[severity]
  const cells = [
    ...(severity ? [{ label: "Severity", value: style.label }] : []),
    ...(runId ? [{ label: "Run", value: runId }] : []),
    ...(agent ? [{ label: "Agent", value: agent }] : []),
    ...(escalatedAt ? [{ label: "Escalated", value: escalatedAt }] : []),
    ...(assignee ? [{ label: "Assignee", value: assignee }] : []),
  ]

  function acknowledge() { setPhase("acknowledged"); onAcknowledge?.() }
  function escalate() { setPhase("escalated"); onEscalate?.() }
  function undo() { setPhase("pending"); onUndo?.() }

  return (
    <AgentSurface
      data-slot="escalation-card"
      data-phase={phase}
      aria-label={`Escalation: ${title}`}
      className={cn(escalationCardVariants({ density }), className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className={cn("grid size-7 shrink-0 place-items-center rounded-md transition-colors duration-200 ease-[var(--ease-snappy)]", style.tile)}>
            {severity === "critical" ? <Siren size={16} weight="light" aria-hidden /> : <Warning size={16} weight="light" aria-hidden />}
          </span>
        }
        title={title}
        subtitle={reason}
        right={
          <span className={cn("inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 font-dotmatrix text-[0.65rem] tracking-wide ring-1 transition-colors duration-200 ease-[var(--ease-snappy)]", style.pill)}>
            {style.label}
          </span>
        }
      />
      <div className="grid">
        <div
          data-open={phase === "pending"}
          aria-hidden={phase !== "pending"}
          inert={phase !== "pending"}
          className={cn(
            "grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            phase !== "pending" && "grid-rows-[0fr] opacity-0",
          )}
        >
          <div className="flex min-h-0 flex-col gap-3.5 overflow-hidden">
            {detail ? <p className="text-sm font-normal text-muted-foreground">{detail}</p> : null}
            {cells.length > 0 ? <AgentTelemetryStrip cells={cells} /> : null}
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <Button variant="secondary" size="sm" onClick={escalate} className="min-h-11 flex-1 gap-1 active:scale-[0.98] sm:min-h-8">
                <ArrowUpRight size={12} weight="light" aria-hidden />Escalate further
              </Button>
              <Button size="sm" onClick={acknowledge} className="min-h-11 flex-1 active:scale-[0.98] sm:min-h-8">
                Acknowledge
              </Button>
            </div>
          </div>
        </div>
        <div
          data-open={phase !== "pending"}
          aria-hidden={phase === "pending"}
          inert={phase === "pending"}
          className={cn(
            "grid grid-rows-[0fr] opacity-0 transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
            phase !== "pending" && "grid-rows-[1fr] opacity-100",
          )}
        >
          <div className="min-h-0 overflow-hidden">
            <div role="status" className="flex flex-wrap items-center gap-2.5 rounded-lg bg-muted/40 px-3 py-2.5">
              <span key={phase} className="s02-check-pop inline-flex shrink-0 motion-reduce:animate-none">
                {phase === "acknowledged" ? (
                  <Check size={16} weight="light" aria-hidden className="text-rx-emerald" />
                ) : (
                  <ArrowUpRight size={16} weight="light" aria-hidden className="text-rx-rose" />
                )}
              </span>
              <p aria-live="polite" className="min-w-0 flex-1 truncate text-sm font-normal text-muted-foreground">
                {phase === "acknowledged" ? `Acknowledged · ${title}` : `Escalated · ${title}`}
              </p>
              <Button variant="ghost" size="sm" onClick={undo} className="min-h-11 shrink-0 gap-1 text-muted-foreground sm:min-h-7">
                <CaretLeft size={12} weight="light" aria-hidden />Undo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </AgentSurface>
  )
}

export { EscalationCard }
