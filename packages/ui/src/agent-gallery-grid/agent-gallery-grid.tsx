import { AgentMark, AgentStatusPill, resolveAgentTone, type AgentPillStatus } from "../agent-ui"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

import {
  agentGalleryCardVariants,
  agentGalleryGridVariants,
  agentGalleryPlateVariants,
  type AgentGalleryGridVariantProps,
} from "./agent-gallery-grid.variants"
import type { AgentGalleryGridProps, AgentGalleryStatus } from "./agent-gallery-grid.types"

const STATUS_LABEL: Record<AgentGalleryStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentGalleryStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

/**
 * Visual gallery cards: a tonal plate with a large sigil and a pinned
 * status pill, then name/role/tagline and a dotmatrix footer. Use
 * AgentGrid for uniform tiles and AgentCardGrid for task cards.
 */
function AgentGalleryGrid({
  agents,
  title,
  label,
  emptyLabel = "No agents yet",
  onOpen,
  variant,
  className,
  children,
  ...props
}: AgentGalleryGridProps & AgentGalleryGridVariantProps) {
  const listLabel = label ?? title ?? "Agents"

  return (
    <div data-slot="agent-gallery-grid" aria-label={listLabel} className={cn("flex w-full min-w-0 flex-col gap-3", className)} {...props}>
      {title ? (
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">{agents?.length ?? 0}</span>
        </div>
      ) : null}
      {children ?? (
        agents && agents.length > 0 ? (
          <ul className={cn(agentGalleryGridVariants({ variant }), "s02-list-in")} aria-label={listLabel}>
            {agents.map((agent) => {
              const status = agent.status ?? "idle"
              const plateTone = resolveAgentTone(agent.name, agent.tone ?? "auto")
              return (
                <li key={agent.id} className="min-w-0">
                  <article
                    data-slot="agent-gallery-card"
                    data-status={status}
                    aria-label={agent.name}
                    className={agentGalleryCardVariants()}
                  >
                    <div data-slot="agent-gallery-plate" className={agentGalleryPlateVariants({ tone: plateTone })}>
                      <AgentMark
                        name={agent.name}
                        tone={agent.tone ?? "auto"}
                        size="lg"
                        active={status === "running"}
                        className="size-14 p-2.5 transition-transform duration-300 ease-[var(--ease-smooth)] group-hover/gallery-card:scale-105 motion-reduce:transition-none"
                      />
                      <span
                        key={status}
                        className="s02-pop-in absolute top-2.5 right-2.5 motion-reduce:animate-none"
                      >
                        <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} />
                      </span>
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-1 px-3.5 py-3">
                      <div className="flex min-w-0 items-baseline gap-2">
                        <h3 className="truncate text-sm font-normal text-foreground">{agent.name}</h3>
                        {agent.role ? <span className="truncate text-xs text-muted-foreground">{agent.role}</span> : null}
                      </div>
                      {agent.tagline ? (
                        <p className="line-clamp-2 text-xs font-normal text-muted-foreground">{agent.tagline}</p>
                      ) : null}
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-border/25 px-3.5 py-2.5">
                      <span className="min-w-0 truncate font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground">
                        {agent.meta ?? agent.model ?? ""}
                      </span>
                      {onOpen ? (
                        <Button
                          type="button"
                          size="xs"
                          variant="ghost"
                          className="min-h-9 shrink-0 active:bg-accent sm:min-h-6"
                          aria-label={`Open ${agent.name}`}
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
          <p data-slot="agent-gallery-empty" className="s02-pop-in rounded-2xl border border-border/35 bg-card px-3.5 py-4 text-sm text-muted-foreground motion-reduce:animate-none">
            {emptyLabel}
          </p>
        )
      )}
    </div>
  )
}

export { AgentGalleryGrid }
