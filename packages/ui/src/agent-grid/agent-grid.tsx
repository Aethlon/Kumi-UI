import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { cn } from "@kumi/utils"

import { agentGridTileVariants, agentGridVariants, type AgentGridVariantProps } from "./agent-grid.variants"
import type { AgentGridItem, AgentGridProps, AgentGridStatus } from "./agent-grid.types"

const STATUS_LABEL: Record<AgentGridStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentGridStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

function TileBody({ agent }: { agent: AgentGridItem }) {
  const status = agent.status ?? "idle"
  return (
    <>
      <AgentMark name={agent.name} tone={agent.tone ?? "auto"} size="lg" active={status === "running"} />
      <span className="w-full truncate font-normal text-foreground">{agent.name}</span>
      {agent.role ? <span className="w-full truncate text-xs text-muted-foreground">{agent.role}</span> : null}
      {agent.model ? (
        <span className="font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground">{agent.model}</span>
      ) : null}
      <span
        key={status}
        data-slot="agent-grid-status"
        className="s02-pop-in mt-1 inline-flex motion-reduce:animate-none"
      >
        <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} />
      </span>
    </>
  )
}

/**
 * Uniform tile grid: every agent is the same centered tile (sigil,
 * name, role, model, status pill). Use AgentGalleryGrid for visual
 * cards and AgentCardGrid for information cards.
 */
function AgentGrid({
  agents,
  title,
  label,
  emptyLabel = "No agents yet",
  selectedId,
  onSelect,
  columns = "3",
  className,
  children,
  ...props
}: AgentGridProps & AgentGridVariantProps) {
  const listLabel = label ?? title ?? "Agents"
  const interactive = Boolean(onSelect)

  return (
    <div data-slot="agent-grid" aria-label={listLabel} className={cn("flex w-full min-w-0 flex-col gap-2", className)} {...props}>
      {title ? (
        <div className="flex items-center justify-between gap-2 px-1">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums">{agents?.length ?? 0}</span>
        </div>
      ) : null}
      {children ?? (
        agents && agents.length > 0 ? (
          <ul className={cn(agentGridVariants({ columns }), "s02-list-in")} aria-label={listLabel}>
            {agents.map((agent) => {
              const selected = selectedId !== undefined && agent.id === selectedId
              const tileClass = agentGridTileVariants({
                state: selected ? "selected" : "default",
                interactive,
              })
              return (
                <li key={agent.id} data-slot="agent-grid-item" data-selected={selected || undefined} className="min-w-0">
                  {onSelect ? (
                    <button
                      type="button"
                      data-slot="agent-grid-tile"
                      aria-current={selected || undefined}
                      aria-label={agent.name}
                      onClick={() => onSelect(agent)}
                      className={cn(tileClass, "h-full w-full")}
                    >
                      <TileBody agent={agent} />
                    </button>
                  ) : (
                    <div data-slot="agent-grid-tile" className={cn(tileClass, "h-full w-full")}>
                      <TileBody agent={agent} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p data-slot="agent-grid-empty" className="s02-pop-in rounded-xl border border-border/35 bg-card px-3 py-4 text-sm text-muted-foreground motion-reduce:animate-none">
            {emptyLabel}
          </p>
        )
      )}
    </div>
  )
}

export { AgentGrid }
