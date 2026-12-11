import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { AgentMark, AgentStatusPill, type AgentPillStatus } from "../agent-ui"
import { easeSnappy } from "@kumi/ui/motion"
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
  const reduceMotion = useReducedMotion()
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
          <div className="inline-flex rounded-md bg-muted/45 p-0.5" role="group" aria-label="Filter roster">
            {(["all", "active", "done"] as const).map((tab) => {
              const isActive = statusFilter === tab
              return (
                <button
                  key={tab}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setStatusFilter(tab)}
                  className={cn(
                    "relative rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-[color,transform] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-95 pointer-coarse:min-h-11 pointer-coarse:px-3 motion-reduce:transition-none",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive ? (
                    reduceMotion ? (
                      <span
                        aria-hidden
                        data-motion="static"
                        className="absolute inset-0 rounded bg-card shadow-[var(--shadow-surface)]"
                      />
                    ) : (
                      <motion.span
                        layoutId="agent-roster-filter-pill"
                        aria-hidden
                        data-motion="layout"
                        transition={easeSnappy}
                        className="absolute inset-0 rounded bg-card shadow-[var(--shadow-surface)]"
                      />
                    )
                  ) : null}
                  <span className="relative">{tab}</span>
                </button>
              )
            })}
          </div>
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            {activeCount} ACTIVE / {agents.length}
          </span>
        </div>
      ) : null}

      <ul className="s02-list-in grid gap-1" role="listbox" aria-label="Agent roster">
        <AnimatePresence initial={false}>
          {filtered.map((agent) => {
            const isSelected = selectedName === agent.name
            const isRunning = agent.status === "running" || agent.status === "busy"
            const clickable = Boolean(onSelect)
            const RowTag = clickable ? "button" : "div"

            return (
              <motion.li
                key={agent.name}
                layout={!reduceMotion}
                initial={false}
                exit={reduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={easeSnappy}
              >
                <RowTag
                  {...(clickable
                    ? {
                        type: "button" as const,
                        onClick: () => onSelect?.(agent),
                      }
                    : {})}
                  aria-selected={clickable ? isSelected : undefined}
                  aria-current={clickable && isSelected ? "true" : undefined}
                  data-selected={isSelected || undefined}
                  className={cn(
                    "flex min-h-11 w-full items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] outline-none motion-reduce:transition-none",
                    clickable &&
                      "cursor-pointer hover:bg-muted/50 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] active:bg-muted/70 motion-reduce:active:scale-100",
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
                          "text-muted-foreground transition-[opacity,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          isSelected ? "translate-x-0 opacity-100" : "-translate-x-0.5 opacity-0",
                        )}
                        aria-hidden
                      />
                    ) : null}
                  </div>
                </RowTag>
              </motion.li>
            )
          })}
        </AnimatePresence>
        {filtered.length === 0 ? (
          <li className="s02-pop-in px-2 py-3 text-xs text-muted-foreground motion-reduce:animate-none">
            No agents in this view
          </li>
        ) : null}
      </ul>
    </div>
  )
}

export { AgentRoster }
export type { RosterAgent }
