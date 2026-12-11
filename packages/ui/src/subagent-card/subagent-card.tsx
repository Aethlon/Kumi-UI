import { ArrowUpRightIcon as ArrowUpRight, StopIcon as Stop } from "@kumi/icons"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import type { SubagentCardProps } from "./subagent-card.types"
import { subagentCardVariants, type SubagentCardVariantProps } from "./subagent-card.variants"

function SubagentCard({
  name,
  task,
  status = "idle",
  progress,
  runId,
  elapsed,
  parentName,
  tone = "auto",
  onOpen,
  onStop,
  className,
  variant,
  size,
  ...props
}: SubagentCardProps & SubagentCardVariantProps) {
  const clamped = progress === undefined ? undefined : Math.min(100, Math.max(0, progress))
  const progressTone =
    status === "failed"
      ? "rose"
      : status === "waiting"
        ? "amber"
        : status === "done"
          ? "emerald"
          : status === "paused" || status === "idle"
            ? "muted"
            : "brand"

  return (
    <section
      data-slot="subagent-card"
      aria-label={`${name} subagent`}
      className={cn(subagentCardVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <AgentMark name={name} tone={tone} active={status === "running"} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <h3 className="truncate text-sm font-normal text-foreground">{name}</h3>
            <span
              key={status}
              data-motion="status"
              className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]"
            >
              <AgentStatusPill status={status} />
            </span>
          </div>
          {parentName ? (
            <p className="mt-0.5 truncate font-dotmatrix text-[0.65rem] text-muted-foreground">
              SPAWNED BY {parentName.toUpperCase()}
            </p>
          ) : null}
        </div>
        {onStop ? (
          <Button
            type="button"
            variant="ghost"
            size="icon-sm"
            aria-label={`Stop ${name}`}
            onClick={onStop}
            className="min-h-11 min-w-11 shrink-0 text-muted-foreground hover:text-foreground active:scale-90 motion-reduce:transition-none sm:min-h-7 sm:min-w-7"
          >
            <Stop weight="light" aria-hidden />
          </Button>
        ) : null}
      </div>

      {task ? <p className="truncate text-sm font-normal text-muted-foreground">{task}</p> : null}

      {clamped !== undefined ? (
        <div className="flex flex-col gap-1">
          <Progress
            value={clamped}
            data-tone={progressTone}
            aria-label={`${name} task progress`}
            className={cn(
              "[&_[data-slot=progress-indicator]]:ease-[var(--ease-smooth)]",
              progressTone === "rose"
                ? "[&_[data-slot=progress-indicator]]:bg-rx-rose"
                : progressTone === "amber"
                  ? "[&_[data-slot=progress-indicator]]:bg-rx-amber"
                  : progressTone === "emerald"
                    ? "[&_[data-slot=progress-indicator]]:bg-rx-emerald"
                    : progressTone === "muted"
                      ? "[&_[data-slot=progress-indicator]]:bg-muted-foreground"
                      : "[&_[data-slot=progress-indicator]]:bg-brand",
            )}
          />
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            <span
              key={clamped}
              data-motion="roll"
              className="inline-block tabular-nums [animation:s02-item-in_240ms_var(--ease-snappy)]"
            >
              {clamped}%
            </span>
          </span>
        </div>
      ) : null}

      {(runId || elapsed || onOpen) ? (
        <div className="flex flex-wrap items-center gap-1.5 border-t border-border/25 pt-2.5">
          {runId ? (
            <Badge variant="outline" className="font-dotmatrix text-[0.65rem]">
              RUN #{runId}
            </Badge>
          ) : null}
          {elapsed ? (
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">{elapsed}</span>
          ) : null}
          {onOpen ? (
            <Button type="button" variant="secondary" size="sm" onClick={onOpen} className="ml-auto min-h-11 sm:min-h-7">
              Open run
              <ArrowUpRight weight="light" aria-hidden data-icon="inline-end" />
            </Button>
          ) : null}
        </div>
      ) : null}
    </section>
  )
}

export { SubagentCard }
