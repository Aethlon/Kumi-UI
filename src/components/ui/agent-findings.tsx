import { Progress } from "@/components/ui/progress"
import type { Status } from "@/components/ui/status-indicator"
import { InfoIcon, OctagonXIcon, TriangleAlertIcon } from "@/lib/icons"
import { cn } from "@/lib/utils"

type FindingSeverity = "info" | "warn" | "crit"

interface SwarmAgentProgress {
  agent: string
  /** Completion, 0–1. */
  progress: number
  status: Status
}

interface AgentFinding {
  id?: string
  agent?: string
  text: string
  severity: FindingSeverity
  time: string
}

const SEVERITY = {
  info: { Icon: InfoIcon, iconClass: "text-muted-foreground", label: "Info" },
  warn: { Icon: TriangleAlertIcon, iconClass: "text-rx-amber", label: "Warning" },
  crit: { Icon: OctagonXIcon, iconClass: "text-rx-rose", label: "Critical" },
} as const

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function AgentFindings({
  agents,
  findings,
  title = "Swarm",
  findingsTitle = "Findings",
  className,
}: {
  agents: SwarmAgentProgress[]
  findings: AgentFinding[]
  title?: string
  findingsTitle?: string
  className?: string
}) {
  return (
    <div
      data-slot="agent-findings"
      className={cn(
        "grid w-full gap-5 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)] md:grid-cols-[240px_1fr]",
        className,
      )}
    >
      <section
        aria-label="Swarm progress"
        className="flex flex-col gap-3 md:border-r md:border-border/30 md:pr-5"
      >
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-micro">{title}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">
            {agents.length} AGENTS
          </p>
        </div>
        <ul className="flex flex-col gap-3.5">
          {agents.map((row) => {
            const pct = Math.round(clamp01(row.progress) * 100)
            return (
              <li key={row.agent} className="flex flex-col gap-1.5">
                <div className="flex items-baseline gap-2">
                  <span className="min-w-0 flex-1 truncate text-sm font-normal text-foreground">
                    {row.agent}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                    {row.status.toUpperCase()}
                  </span>
                  <span
                    className={cn(
                      "w-9 shrink-0 text-right font-dotmatrix text-xs",
                      pct >= 100 ? "text-brand" : "text-muted-foreground",
                    )}
                  >
                    {pct}%
                  </span>
                </div>
                <Progress value={pct} aria-label={`${row.agent} progress`} />
              </li>
            )
          })}
        </ul>
        {agents.length === 0 ? (
          <p className="text-xs font-normal text-muted-foreground">No agents running</p>
        ) : null}
      </section>

      <section aria-label="Findings feed" className="flex min-w-0 flex-col gap-3">
        <div className="flex items-baseline justify-between gap-3">
          <p className="text-micro">{findingsTitle}</p>
          <p className="font-dotmatrix text-xs text-muted-foreground">
            {findings.length} FINDING{findings.length === 1 ? "" : "S"}
          </p>
        </div>
        {findings.length ? (
          <ul className="flex flex-col gap-2">
            {findings.map((finding, index) => {
              const severity = SEVERITY[finding.severity]
              const Icon = severity.Icon
              return (
                <li
                  key={finding.id ?? `${finding.time}-${finding.text}`}
                  className="s02-pop-in flex items-start gap-2.5 rounded-xl bg-muted/40 px-3 py-2.5"
                  style={{ animationDelay: `${index * 70}ms` }}
                >
                  <span className={cn("mt-0.5 shrink-0", severity.iconClass)}>
                    <Icon className="size-4" />
                    <span className="sr-only">{severity.label}</span>
                  </span>
                  <span className="min-w-0 flex-1 text-sm leading-relaxed font-normal text-foreground">
                    {finding.agent ? (
                      <span className="mr-1.5 font-dotmatrix text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                        {finding.agent}
                      </span>
                    ) : null}
                    {finding.text}
                  </span>
                  <span className="shrink-0 font-dotmatrix text-xs text-muted-foreground">
                    {finding.time}
                  </span>
                </li>
              )
            })}
          </ul>
      ) : (
          <p className="text-xs font-normal text-muted-foreground">No findings yet</p>
        )}
      </section>
    </div>
  )
}

export { AgentFindings }
export type { AgentFinding, FindingSeverity, SwarmAgentProgress }
