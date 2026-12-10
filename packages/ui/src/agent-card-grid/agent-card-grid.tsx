import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

import {
  agentCardGridCardVariants,
  agentCardGridVariants,
  type AgentCardGridVariantProps,
} from "./agent-card-grid.variants"
import type { AgentCardGridProps, AgentCardGridStatus } from "./agent-card-grid.types"

const STATUS_LABEL: Record<AgentCardGridStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentCardGridStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

function clampProgress(value: number): number {
  return Math.min(100, Math.max(0, Math.round(value)))
}

/**
 * Information-card grid: identity header, task body with optional
 * progress bar, and a dotmatrix/model footer per card. Use
 * AgentGalleryGrid for visual plates and AgentGrid for bare tiles.
 */
function AgentCardGrid({
  agents,
  title,
  label,
  emptyLabel = "No agents yet",
  selectedId,
  onOpen,
  variant,
  className,
  children,
  ...props
}: AgentCardGridProps & AgentCardGridVariantProps) {
  const listLabel = label ?? title ?? "Agents"

  return (
    <div data-slot="agent-card-grid" aria-label={listLabel} className={cn("flex w-full min-w-0 flex-col gap-3", className)} {...props}>
      {title ? (
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">{agents?.length ?? 0}</span>
        </div>
      ) : null}
      {children ?? (
        agents && agents.length > 0 ? (
          <ul className={agentCardGridVariants({ variant })} aria-label={listLabel}>
            {agents.map((agent) => {
              const status = agent.status ?? "idle"
              const selected = selectedId !== undefined && agent.id === selectedId
              return (
                <li key={agent.id} className="min-w-0">
                  <article
                    data-slot="agent-card-grid-card"
                    data-status={status}
                    data-selected={selected || undefined}
                    aria-label={agent.name}
                    className={agentCardGridCardVariants({ state: selected ? "selected" : "default" })}
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <AgentMark
                        name={agent.name}
                        tone={agent.tone ?? "auto"}
                        size="sm"
                        active={status === "running"}
                        className="shrink-0"
                      />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <h3 className="truncate text-sm font-normal text-foreground">{agent.name}</h3>
                        {agent.role ? (
                          <span className="truncate text-xs text-muted-foreground">{agent.role}</span>
                        ) : null}
                      </div>
                      <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} className="shrink-0" />
                    </div>
                    {agent.task ? (
                      <p className="line-clamp-2 text-sm font-normal text-muted-foreground">{agent.task}</p>
                    ) : null}
                    {agent.progress !== undefined ? (
                      <Progress value={clampProgress(agent.progress)} aria-label={`${agent.name} progress`} />
                    ) : null}
                    <div className="mt-auto flex items-center justify-between gap-2 border-t border-border/25 pt-2.5">
                      <span className="flex min-w-0 items-center gap-1.5">
                        {agent.model ? (
                          <Badge
                            variant="outline"
                            className="shrink-0 border-transparent bg-muted/60 font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground"
                          >
                            {agent.model}
                          </Badge>
                        ) : null}
                        {agent.meta ? (
                          <span className="truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground tabular-nums">
                            {agent.meta}
                          </span>
                        ) : null}
                      </span>
                      {onOpen ? (
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          className="min-h-9 shrink-0 sm:min-h-6"
                          aria-label={`Open ${agent.name}`}
                          aria-current={selected || undefined}
                          onClick={() => onOpen(agent)}
                        >
                          Open
                        </Button>
                      ) : null}
                    </div>
                  </article>
                </li>
              )
            })}
          </ul>
        ) : (
          <p data-slot="agent-card-grid-empty" className="rounded-2xl border border-border/35 bg-card px-3.5 py-4 text-sm text-muted-foreground">
            {emptyLabel}
          </p>
        )
      )}
    </div>
  )
}

export { AgentCardGrid }
