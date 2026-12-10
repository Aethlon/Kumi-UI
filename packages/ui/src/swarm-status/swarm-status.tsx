import { Users } from "@phosphor-icons/react"

import { AgentMark, AgentStatusPill, AgentSurface } from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import { swarmStatusVariants, type SwarmStatusVariantProps } from "./swarm-status.variants"
import type { SwarmStatusMember, SwarmStatusProps } from "./swarm-status.types"

const COUNT_TONE: Record<string, string> = {
  running: "text-rx-sky",
  waiting: "text-rx-amber",
  done: "text-rx-emerald",
  failed: "text-rx-rose",
  paused: "text-muted-foreground",
  idle: "text-muted-foreground",
}

function aggregateStatus(members: SwarmStatusMember[]) {
  if (members.some((m) => m.status === "failed")) return "failed" as const
  if (members.some((m) => m.status === "waiting")) return "waiting" as const
  if (members.some((m) => m.status === "running")) return "running" as const
  if (members.length > 0 && members.every((m) => m.status === "done")) return "done" as const
  if (members.some((m) => m.status === "paused")) return "paused" as const
  return "idle" as const
}

function SwarmStatus({
  label = "Swarm status",
  members,
  meta,
  onAdvanceMember,
  variant,
  size,
  className,
}: SwarmStatusProps & SwarmStatusVariantProps) {
  const running = members.filter((m) => m.status === "running").length
  const waiting = members.filter((m) => m.status === "waiting").length
  const done = members.filter((m) => m.status === "done").length
  const failed = members.filter((m) => m.status === "failed").length
  const percent = members.length > 0 ? Math.round((done / members.length) * 100) : 0

  const counts = [
    { status: "running" as const, value: running },
    { status: "waiting" as const, value: waiting },
    { status: "done" as const, value: done },
    { status: "failed" as const, value: failed },
  ].filter((c) => c.value > 0)

  return (
    <AgentSurface
      data-slot="swarm-status"
      aria-label={label}
      className={cn(swarmStatusVariants({ variant, size }), "max-w-xl", className)}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted/80 text-foreground shadow-[var(--shadow-surface)]">
            <Users size={15} weight="light" aria-hidden />
          </span>
          <h3 className="text-sm font-normal text-foreground">{label}</h3>
        </div>
        <AgentStatusPill status={aggregateStatus(members)} />
      </div>

      <div className="flex flex-wrap items-center gap-1.5" aria-live="polite">
        <span className="rounded-md border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {members.length} AGENTS
        </span>
        {counts.map((c) => (
          <span
            key={c.status}
            className="rounded-md border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] whitespace-nowrap tabular-nums"
          >
            <span className={COUNT_TONE[c.status]}>{c.value}</span>{" "}
            <span className="text-muted-foreground uppercase">{c.status}</span>
          </span>
        ))}
        <span className="rounded-md border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          {percent}% DONE
        </span>
      </div>

      <Progress
        value={percent}
        aria-label={`${done} of ${members.length} swarm members done`}
      />

      {members.length === 0 ? (
        <p className="text-xs font-normal text-muted-foreground">No swarm members yet.</p>
      ) : null}

      {meta ? (
        <p className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          {meta}
        </p>
      ) : null}

      {onAdvanceMember && members.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {members.map((member) => (
            <Button
              key={member.id}
              type="button"
              size="xs"
              variant="secondary"
              aria-label={`Advance ${member.name}`}
              onClick={() => onAdvanceMember(member.id)}
              className="gap-1.5 transition-transform duration-150 ease-[var(--ease-snappy)] motion-reduce:transition-none"
            >
              <AgentMark name={member.name} size="sm" active={member.status === "running"} />
              <span className="max-w-24 truncate">{member.name}</span>
            </Button>
          ))}
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { SwarmStatus }
