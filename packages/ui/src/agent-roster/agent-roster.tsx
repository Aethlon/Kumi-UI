import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { cn } from "@kumi/utils"

interface RosterAgent {
  name: string
  role?: string
  status?: "idle" | "running" | "busy" | "complete" | "paused" | "error"
  task?: string
}

function toPillStatus(status: RosterAgent["status"]): AgentPillStatus {
  if (status === "running" || status === "busy") return "running"
  if (status === "complete") return "done"
  if (status === "error") return "failed"
  if (status === "paused") return "paused"
  return "idle"
}

function AgentRoster({
  agents,
  selectedName,
  onSelect,
  showFilter = false,
  className,
}: {
  agents: RosterAgent[]
  selectedName?: string
  onSelect?: (agent: RosterAgent) => void
  showFilter?: boolean
  className?: string
}) {
  const [statusFilter, setStatusFilter] = React.useState<"all" | "active" | "done">("all")

  const filtered = React.useMemo(() => {
    if (statusFilter === "active") {
      return agents.filter((a) => a.status === "running" || a.status === "busy")
    }
    if (statusFilter === "done") {
      return agents.filter((a) => a.status === "complete")
    }
    return agents
  }, [agents, statusFilter])

  const activeCount = agents.filter((a) => a.status === "running" || a.status === "busy").length

  return (
    <div data-slot="agent-roster" className={cn("flex w-full flex-col gap-2", className)}>
      {showFilter ? (
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 pb-1">
          <div className="inline-flex rounded-md bg-muted/45 p-0.5">
            {(["all", "active", "done"] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                aria-pressed={statusFilter === tab}
                onClick={() => setStatusFilter(tab)}
                className={cn(
                  "rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-colors",
                  statusFilter === tab
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab}
              </button>
            ))}
          </div>
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {activeCount} ACTIVE / {agents.length}
          </span>
        </div>
      ) : null}

      <ul className="grid gap-1" role="listbox" aria-label="Agent roster">
        {filtered.map((agent) => {
          const isSelected = selectedName === agent.name
          const isRunning = agent.status === "running" || agent.status === "busy"
          const clickable = Boolean(onSelect)
          const RowTag = clickable ? "button" : "div"

          return (
            <li key={agent.name}>
              <RowTag
                {...(clickable
                  ? {
                      type: "button" as const,
                      onClick: () => onSelect?.(agent),
                    }
                  : {})}
                aria-selected={clickable ? isSelected : undefined}
                className={cn(
                  "flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors duration-200 ease-[var(--ease-snappy)] outline-none",
                  clickable &&
                    "cursor-pointer hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50",
                  isSelected && "bg-muted/80 shadow-[var(--shadow-surface)]",
                )}
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5">
                  <AgentMark name={agent.name} active={isRunning} size="sm" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                      <span className="truncate text-sm text-foreground">{agent.name}</span>
                      {agent.role ? (
                        <span className="truncate text-xs text-muted-foreground">{agent.role}</span>
                      ) : null}
                    </div>
                    {agent.task ? (
                      <p className="mt-0.5 truncate font-dotmatrix text-[0.68rem] text-muted-foreground">
                        {agent.task}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <AgentStatusPill status={toPillStatus(agent.status)} />
                  {clickable ? (
                    <ArrowRight
                      size={12}
                      weight="light"
                      className={cn(
                        "text-muted-foreground transition-opacity",
                        isSelected ? "opacity-100" : "opacity-0",
                      )}
                      aria-hidden
                    />
                  ) : null}
                </div>
              </RowTag>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export { AgentRoster }
export type { RosterAgent }
