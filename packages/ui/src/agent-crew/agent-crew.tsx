import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
  type AgentPillStatus,
} from "../agent-ui"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface CrewAgent {
  name: string
  role?: string
  status?: "idle" | "running" | "busy" | "complete" | "paused" | "error"
  task?: string
  progress?: number
}

interface AgentCrewLabels {
  title?: string
  leadRole?: string
  membersHeading?: string
}

function mapPillStatus(status: CrewAgent["status"]): AgentPillStatus {
  if (status === "running" || status === "busy") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

function AgentCrew({
  lead,
  members,
  title = "Agent crew",
  subtitle,
  showTelemetry = true,
  labels,
  onSelectMember,
  className,
}: {
  lead: CrewAgent
  members: CrewAgent[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  labels?: AgentCrewLabels
  onSelectMember?: (agent: CrewAgent) => void
  className?: string
}) {
  const [selectedName, setSelectedName] = React.useState<string>(lead.name)
  const allMembers = React.useMemo(() => [lead, ...members], [lead, members])
  const selected = allMembers.find((m) => m.name === selectedName) ?? lead

  const runningCount = members.filter((m) => m.status === "running" || m.status === "busy").length
  const doneCount = members.filter((m) => m.status === "complete").length

  function select(agent: CrewAgent) {
    setSelectedName(agent.name)
    onSelectMember?.(agent)
  }

  return (
    <AgentSurface
      data-slot="agent-crew"
      aria-label={labels?.title ?? title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={lead.name} active={lead.status === "running" || runningCount > 0} size="sm" />}
        title={labels?.title ?? title}
        subtitle={subtitle ?? `${lead.name} coordinating ${members.length} subagents`}
        right={<AgentStatusPill status={mapPillStatus(lead.status)} />}
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Lead", value: lead.name },
            { label: "Subagents", value: members.length },
            { label: "Running", value: runningCount },
            { label: "Done", value: `${doneCount}/${members.length}` },
          ]}
        />
      ) : null}

      <button
        type="button"
        aria-pressed={selectedName === lead.name}
        onClick={() => select(lead)}
        className={cn(
          "flex w-full flex-col gap-2 rounded-xl p-3 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
          selectedName === lead.name
            ? "bg-muted/75 shadow-[var(--shadow-surface)]"
            : "bg-muted/35 hover:bg-muted/55",
        )}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <AgentMark name={lead.name} active={lead.status === "running"} size="md" />
            <div className="min-w-0">
              <p className="truncate text-sm text-foreground">{lead.name}</p>
              <p className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase">
                {lead.role ?? labels?.leadRole ?? "Orchestrator"}
              </p>
            </div>
          </div>
          <AgentStatusPill status={mapPillStatus(lead.status)} />
        </div>
        {lead.task ? (
          <p className="text-xs leading-relaxed text-muted-foreground">{lead.task}</p>
        ) : null}
      </button>

      <div className="flex flex-col items-center py-0.5" aria-hidden>
        <span className="h-3 w-px bg-border/50" />
        <span className="h-px w-3/4 bg-border/35" />
      </div>

      <div className="grid gap-2">
        <p className="text-micro">{labels?.membersHeading ?? "Subagents"}</p>
        <div className="grid gap-2 sm:grid-cols-2">
          {members.map((member) => {
            const isSelected = selectedName === member.name
            const isRunning = member.status === "running" || member.status === "busy"
            return (
              <button
                key={member.name}
                type="button"
                aria-pressed={isSelected}
                onClick={() => select(member)}
                className={cn(
                  "flex min-h-20 flex-col justify-between gap-2 rounded-xl p-3 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  isSelected
                    ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                    : "bg-muted/35 hover:bg-muted/55",
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <AgentMark name={member.name} active={isRunning} size="sm" />
                    <div className="min-w-0">
                      <p className="truncate text-sm text-foreground">{member.name}</p>
                      {member.role ? (
                        <p className="truncate text-[0.72rem] text-muted-foreground">{member.role}</p>
                      ) : null}
                    </div>
                  </div>
                  <AgentStatusPill status={mapPillStatus(member.status)} />
                </div>

                {member.task ? (
                  <p className="line-clamp-2 text-xs text-muted-foreground">{member.task}</p>
                ) : null}

                {typeof member.progress === "number" ? (
                  <Progress value={Math.min(100, Math.max(0, member.progress))} className="h-1" />
                ) : null}
              </button>
            )
          })}
        </div>
      </div>

      {selected ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-muted/40 px-3 py-2 text-xs">
          <span className="inline-flex items-center gap-1.5 font-dotmatrix text-foreground">
            <ArrowRight size={12} weight="light" className="text-muted-foreground" aria-hidden />
            {selected.name}
          </span>
          <span className="truncate text-muted-foreground">
            {selected.task ?? "Idle and ready for delegation"}
          </span>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentCrew }
export type { AgentCrewLabels, CrewAgent }
