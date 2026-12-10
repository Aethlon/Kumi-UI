import { ArrowRight, Users } from "@phosphor-icons/react"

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

import { swarmPanelVariants, type SwarmPanelVariantProps } from "./swarm-panel.variants"
import type { SwarmPanelMember, SwarmPanelProps } from "./swarm-panel.types"

function aggregateStatus(members: SwarmPanelMember[]) {
  if (members.some((m) => m.status === "failed")) return "failed" as const
  if (members.some((m) => m.status === "waiting")) return "waiting" as const
  if (members.some((m) => m.status === "running")) return "running" as const
  if (members.length > 0 && members.every((m) => m.status === "done")) return "done" as const
  if (members.some((m) => m.status === "paused")) return "paused" as const
  return "idle" as const
}

function SwarmPanel({
  title = "Swarm",
  subtitle,
  members,
  onAdvanceMember,
  variant,
  size,
  className,
}: SwarmPanelProps & SwarmPanelVariantProps) {
  const running = members.filter((m) => m.status === "running").length
  const waiting = members.filter((m) => m.status === "waiting").length
  const done = members.filter((m) => m.status === "done").length
  const percent = members.length > 0 ? Math.round((done / members.length) * 100) : 0

  return (
    <AgentSurface
      data-slot="swarm-panel"
      aria-label={title}
      className={cn(swarmPanelVariants({ variant, size }), "max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Users size={15} weight="light" aria-hidden />
          </span>
        }
        title={title}
        subtitle={subtitle}
        right={<AgentStatusPill status={aggregateStatus(members)} />}
      />

      <AgentTelemetryStrip
        cells={[
          { label: "Members", value: members.length },
          { label: "Running", value: running },
          { label: "Done", value: done },
          { label: "Needs you", value: waiting },
        ]}
      />

      <Progress value={percent} aria-label={`${done} of ${members.length} members done`} />

      {members.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No swarm members yet.</p>
      ) : (
        <ul className="grid gap-1.5">
          {members.map((member) => (
            <li
              key={member.id}
              className="flex items-center gap-2.5 rounded-lg border border-border/25 bg-muted/30 px-2.5 py-2 transition-colors duration-150 ease-[var(--ease-snappy)] hover:bg-muted/50 motion-reduce:transition-none"
            >
              <AgentMark name={member.name} size="md" active={member.status === "running"} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-normal text-foreground">{member.name}</p>
                <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
                  {member.role}
                  {member.task ? <span> · {member.task}</span> : null}
                </p>
              </div>
              {member.meta ? (
                <span className="hidden shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
                  {member.meta}
                </span>
              ) : null}
              <AgentStatusPill status={member.status} />
              {onAdvanceMember ? (
                <Button
                  type="button"
                  size="icon-xs"
                  variant="ghost"
                  aria-label={`Advance ${member.name}`}
                  onClick={() => onAdvanceMember(member.id)}
                >
                  <ArrowRight size={12} weight="light" aria-hidden />
                </Button>
              ) : null}
            </li>
          ))}
        </ul>
      )}
    </AgentSurface>
  )
}

export { SwarmPanel }
