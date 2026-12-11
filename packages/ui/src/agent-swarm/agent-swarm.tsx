import { UsersIcon as Users } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AgentMark, AgentStatusPill, AgentTelemetryStrip } from "../agent-ui"
import { agentSwarmVariants, type AgentSwarmVariantProps } from "./agent-swarm.variants"
import type { AgentSwarmProps } from "./agent-swarm.types"

const DEFAULT_MEMBERS = [
  { name: "Researcher", role: "Web research", status: "running" as const },
  { name: "Scribe", role: "Drafting", status: "paused" as const },
  { name: "Scout", role: "Monitoring", status: "waiting" as const },
]

function AgentSwarm({
  name = "Launch swarm",
  description,
  members = DEFAULT_MEMBERS,
  selectedName,
  onSelectMember,
  footer,
  className,
  variant,
  size,
  ...props
}: AgentSwarmProps & AgentSwarmVariantProps) {
  const running = members.filter((m) => m.status === "running").length
  const waiting = members.filter((m) => m.status === "waiting").length
  const done = members.filter((m) => m.status === "done").length

  return (
    <section
      data-slot="agent-swarm"
      aria-label={`${name} summary`}
      className={cn(agentSwarmVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted/60 text-muted-foreground">
            <Users weight="light" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h3 className="truncate text-sm font-normal text-foreground">{name}</h3>
            <p className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
              <span
                key={`${members.length}-${running}`}
                className="inline-block animate-[s02-fade-in_180ms_var(--ease-snappy)] motion-reduce:animate-none"
              >
                {members.length} MEMBERS · {running} RUNNING
              </span>
            </p>
          </div>
        </div>
        <div className="flex shrink-0 -space-x-1.5" aria-hidden="true">
          {members.slice(0, 5).map((member) => (
            <span key={member.name} className="ring-2 ring-card rounded-md">
              <AgentMark name={member.name} size="sm" active={member.status === "running"} />
            </span>
          ))}
          {members.length > 5 ? (
            <span className="inline-flex size-5 items-center justify-center rounded-md bg-muted font-dotmatrix text-[0.6rem] text-muted-foreground ring-2 ring-card">
              +{members.length - 5}
            </span>
          ) : null}
        </div>
      </div>

      {description ? <p className="text-sm font-normal text-muted-foreground">{description}</p> : null}

      <AgentTelemetryStrip
        cells={[
          { label: "Members", value: String(members.length) },
          { label: "Running", value: String(running) },
          { label: "Needs you", value: String(waiting) },
          { label: "Done", value: String(done) },
        ]}
      />

      {members.length > 0 ? (
        <ul className="s02-list-in flex flex-wrap gap-1.5" aria-label="Swarm members">
          {members.map((member) => {
            const selected = selectedName === member.name
            const chip = (
              <>
                <AgentMark name={member.name} size="sm" active={member.status === "running"} />
                <span className="truncate">{member.name}</span>
                {member.status ? <AgentStatusPill status={member.status} /> : null}
              </>
            )
            const chipClass = cn(
              "inline-flex max-w-full items-center gap-2 rounded-lg border px-2 py-1.5 text-xs font-normal outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
              selected
                ? "border-border/35 bg-muted/80 text-foreground shadow-[var(--shadow-surface)]"
                : "border-border/35 bg-muted/40 text-muted-foreground hover:bg-accent hover:text-foreground",
              onSelectMember &&
                "min-h-11 cursor-pointer active:scale-[0.98] focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-0",
            )
            return (
              <li key={member.name} className="min-w-0">
                {onSelectMember ? (
                  <button
                    type="button"
                    aria-pressed={selected}
                    data-selected={selected || undefined}
                    onClick={() => onSelectMember(member)}
                    className={chipClass}
                  >
                    {chip}
                  </button>
                ) : (
                  <span className={chipClass}>{chip}</span>
                )}
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="s02-pop-in rounded-lg border border-dashed border-border/35 px-3 py-2 font-dotmatrix text-[0.68rem] text-muted-foreground">
          NO MEMBERS IN THIS SWARM
        </p>
      )}

      {footer ? <div className="border-t border-border/25 pt-3">{footer}</div> : null}
    </section>
  )
}

export { AgentSwarm }
