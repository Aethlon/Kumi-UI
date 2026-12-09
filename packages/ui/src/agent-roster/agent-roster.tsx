import * as React from "react"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

interface RosterAgent {
  name: string
  role: string
  status: Status
  task?: string
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function AgentRoster({
  agents,
  selectedName,
  onSelect,
  className,
}: {
  agents: RosterAgent[]
  /** Controlled selected row; rows become buttons when this or onSelect is set. */
  selectedName?: string
  onSelect?: (agent: RosterAgent, index: number) => void
  className?: string
}) {
  const interactive = Boolean(onSelect) || selectedName !== undefined

  return (
    <ul
      data-slot="agent-roster"
      aria-label="Agents"
      className={cn("flex w-full max-w-md flex-col gap-1", className)}
    >
      {agents.map((agent, index) => {
        const selected = selectedName === agent.name
        const rowClass = cn(
          "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-[var(--duration-micro)] ease-[var(--ease-snappy)]",
          selected ? "bg-muted/70" : "hover:bg-muted/60",
        )
        const content = (
          <>
            <Avatar className="shrink-0">
              <AvatarFallback className="font-dotmatrix text-xs">
                {initials(agent.name)}
              </AvatarFallback>
            </Avatar>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-normal text-foreground">{agent.name}</span>
              <span className="block truncate text-xs font-normal text-muted-foreground">
                {agent.role}
                {agent.task ? ` · ${agent.task}` : ""}
              </span>
            </span>
            <StatusIndicator status={agent.status} showLabel={false} className="shrink-0" />
          </>
        )

        return (
          <li key={`${agent.name}-${index}`} data-selected={selected || undefined}>
            {interactive ? (
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => onSelect?.(agent, index)}
                className={cn(rowClass, "outline-none focus-visible:ring-3 focus-visible:ring-ring/50")}
              >
                {content}
              </button>
            ) : (
              <div className={rowClass}>{content}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { AgentRoster }
export type { RosterAgent }
