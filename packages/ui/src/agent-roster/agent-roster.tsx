import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

interface RosterAgent {
  name: string
  role: string
  status: Status
  task?: string
}

function AgentRoster({
  agents,
  className,
}: {
  agents: RosterAgent[]
  className?: string
}) {
  return (
    <ul
      data-slot="agent-roster"
      aria-label="Agents"
      className={cn("flex w-full max-w-md flex-col gap-1", className)}
    >
      {agents.map((agent) => (
        <li
          key={agent.name}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors duration-200 ease-[var(--ease-snappy)] hover:bg-muted/60"
        >
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
          >
            {agent.name.split(/\s+/).slice(0, 2).map((p) => p.charAt(0).toUpperCase()).join("")}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-normal text-foreground">{agent.name}</span>
            <span className="block truncate text-xs font-normal text-muted-foreground">
              {agent.role}{agent.task ? ` · ${agent.task}` : ""}
            </span>
          </span>
          <StatusIndicator status={agent.status} showLabel={false} />
        </li>
      ))}
    </ul>
  )
}

export { AgentRoster }
export type { RosterAgent }
