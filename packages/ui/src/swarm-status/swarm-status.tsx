import type * as React from "react"
import { UsersIcon as Users } from "@kumi/icons"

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

/* Remounts on change so the short eased entrance replays: counts roll. */
function RollValue({ value }: { value: React.ReactNode }) {
  return (
    <span
      key={String(value)}
      data-motion="roll"
      className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
    >
      {value}
    </span>
  )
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
  const overall = aggregateStatus(members)
  const progressTone =
    overall === "failed"
      ? "rose"
      : overall === "waiting"
        ? "amber"
        : overall === "done"
          ? "emerald"
          : overall === "running"
            ? "brand"
            : "muted"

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
        <span
          key={overall}
          data-motion="status"
          className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]"
        >
          <AgentStatusPill status={overall} />
        </span>
      </div>

      <div className="s02-list-in flex flex-wrap items-center gap-1.5" aria-live="polite">
        <span className="rounded-md border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          <RollValue value={`${members.length} AGENTS`} />
        </span>
        {counts.map((c) => (
          <span
            key={c.status}
            className="rounded-md border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] whitespace-nowrap tabular-nums transition-colors duration-200 ease-[var(--ease-snappy)]"
          >
            <span className={COUNT_TONE[c.status]}>
              <RollValue value={c.value} />
            </span>{" "}
            <span className="text-muted-foreground uppercase">{c.status}</span>
          </span>
        ))}
        <span className="rounded-md border border-border/35 bg-muted/40 px-2 py-1 font-dotmatrix text-[0.65rem] whitespace-nowrap text-muted-foreground tabular-nums">
          <RollValue value={`${percent}% DONE`} />
        </span>
      </div>

      <Progress
        value={percent}
        data-tone={progressTone}
        aria-label={`${done} of ${members.length} swarm members done`}
        className={cn(
          "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
          progressTone === "rose"
            ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
            : progressTone === "amber"
              ? "[&_[data-slot=progress-indicator]]:bg-rx-amber"
              : progressTone === "emerald"
                ? "[&_[data-slot=progress-indicator]]:bg-rx-emerald"
                : progressTone === "brand"
                  ? "[&_[data-slot=progress-indicator]]:bg-brand"
                  : "[&_[data-slot=progress-indicator]]:bg-muted-foreground",
        )}
      />

      {members.length === 0 ? (
        <p className="s02-pop-in text-xs font-normal text-muted-foreground">No swarm members yet.</p>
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
              className="min-h-11 gap-1.5 transition-transform duration-150 ease-[var(--ease-snappy)] active:scale-95 motion-reduce:transition-none sm:min-h-6"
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
