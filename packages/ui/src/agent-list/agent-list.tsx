import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { cn } from "@kumi/utils"

import {
  agentListRowVariants,
  agentListVariants,
  type AgentListVariantProps,
} from "./agent-list.variants"
import type { AgentListItem, AgentListProps, AgentListStatus } from "./agent-list.types"

const STATUS_LABEL: Record<AgentListStatus, string> = {
  online: "Online",
  busy: "Busy",
  running: "Running",
  idle: "Idle",
  offline: "Offline",
  paused: "Paused",
  error: "Failed",
  complete: "Done",
}

function toPillStatus(status: AgentListStatus): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

function RowBody({ agent }: { agent: AgentListItem }) {
  const status = agent.status ?? "idle"
  return (
    <>
      <AgentMark name={agent.name} tone={agent.tone ?? "auto"} size="sm" className="shrink-0" />
      <span className="flex min-w-0 flex-1 flex-col justify-center gap-px">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="truncate font-normal text-foreground">{agent.name}</span>
          {agent.model ? (
            <span className="hidden shrink-0 font-dotmatrix text-[0.6rem] tracking-wide text-muted-foreground min-[420px]:inline">
              {agent.model}
            </span>
          ) : null}
        </span>
        <span className="truncate text-xs text-muted-foreground">{agent.task ?? agent.role ?? ""}</span>
      </span>
      <AgentStatusPill status={toPillStatus(status)} label={STATUS_LABEL[status]} className="shrink-0" />
    </>
  )
}

/**
 * Matte roster list: one row per agent (sigil, name/task, status pill),
 * optionally selectable. Rows are real buttons when `onSelect` is set,
 * with `aria-current` marking the selection.
 */
function AgentList({
  agents,
  title,
  label,
  emptyLabel = "No agents yet",
  selectedId,
  onSelect,
  variant,
  size = "md",
  className,
  children,
  ...props
}: AgentListProps & AgentListVariantProps) {
  const listLabel = label ?? title ?? "Agents"
  const markInteractive = Boolean(onSelect)

  return (
    <div
      data-slot="agent-list"
      aria-label={listLabel}
      className={cn(agentListVariants({ variant, size }), className)}
      {...props}
    >
      {title ? (
        <div className="flex items-center justify-between gap-2 px-2 pt-1 pb-1.5">
          <span className="truncate text-sm font-normal text-foreground">{title}</span>
          <span
            key={agents?.length ?? 0}
            data-slot="agent-list-count"
            className="s02-pop-in shrink-0 font-dotmatrix text-xs text-muted-foreground tabular-nums motion-reduce:animate-none"
          >
            {agents?.length ?? 0}
          </span>
        </div>
      ) : null}
      {children ?? (
        agents && agents.length > 0 ? (
          <ul className="s02-list-in flex flex-col gap-0.5" aria-label={listLabel}>
            {agents.map((agent) => {
              const selected = selectedId !== undefined && agent.id === selectedId
              const rowClass = agentListRowVariants({
                size,
                state: selected ? "selected" : "default",
                interactive: markInteractive,
              })
              return (
                <li key={agent.id} data-slot="agent-list-item" data-selected={selected || undefined} className="min-w-0">
                  {onSelect ? (
                    <button
                      type="button"
                      data-slot="agent-list-row"
                      data-interactive="true"
                      aria-current={selected || undefined}
                      onClick={() => onSelect(agent)}
                      className={rowClass}
                    >
                      <RowBody agent={agent} />
                    </button>
                  ) : (
                    <div data-slot="agent-list-row" className={rowClass}>
                      <RowBody agent={agent} />
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p
            data-slot="agent-list-empty"
            className="s02-pop-in px-2 py-2 text-sm text-muted-foreground motion-reduce:animate-none"
          >
            {emptyLabel}
          </p>
        )
      )}
    </div>
  )
}

export { AgentList }
