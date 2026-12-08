import { AgentCard } from "../agent-card/agent-card"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

interface CrewAgent {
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

function AgentCrew({
  lead,
  members = [],
  className,
}: {
  lead: CrewAgent
  members?: CrewAgent[]
  className?: string
}) {
  return (
    <div data-slot="agent-crew" className={cn("grid w-full max-w-2xl", className)}>
      <AgentCard
        name={lead.name}
        role={lead.role}
        status={lead.status}
        task={lead.task}
        className="max-w-none"
      />
      {members.length > 0 ? (
        <>
          <div aria-hidden className="mx-auto h-4 w-px bg-border" />
          <ul aria-label="Subagents" className="mt-3 grid gap-3 sm:grid-cols-2">
            {members.map((member) => (
              <li
                key={member.name}
                className="flex flex-col gap-2.5 rounded-2xl bg-card p-3.5 shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-200 ease-[var(--ease-snappy)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-modal)]"
              >
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden
                    className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
                  >
                    {initials(member.name)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {member.name}
                    </span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {member.role}
                    </span>
                  </span>
                  <StatusIndicator status={member.status} showLabel={false} />
                </div>
                {member.task ? (
                  <p className="text-xs font-normal text-muted-foreground">
                    {member.task}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </div>
  )
}

export { AgentCrew }
export type { CrewAgent }
