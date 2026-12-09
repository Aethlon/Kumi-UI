import * as React from "react"
import { Info, Warning, X } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Button } from "../button/button"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

type FindingSeverity = "info" | "warn" | "crit"
type FindingFilter = "all" | FindingSeverity

interface SwarmAgentProgress {
  agent: string
  progress: number
  status?: "running" | "complete" | "paused"
}

interface AgentFinding {
  id: string
  agent?: string
  severity?: FindingSeverity
  text: string
  time: string
}

interface AgentFindingsLabels {
  title?: string
  swarmHeading?: string
  findingsHeading?: string
  empty?: string
}

function SeverityGlyph({ severity }: { severity: FindingSeverity }) {
  if (severity === "crit") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-foreground px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-background uppercase">
        <Warning size={10} weight="fill" aria-hidden />
        CRIT
      </span>
    )
  }
  if (severity === "warn") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-muted px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-foreground uppercase ring-1 ring-foreground/25">
        WARN
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded bg-muted/45 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
      <Info size={10} weight="light" aria-hidden />
      INFO
    </span>
  )
}

function AgentFindings({
  agents,
  findings: initialFindings,
  title = "Swarm findings",
  subtitle,
  showTelemetry = true,
  labels,
  onDismissFinding,
  className,
}: {
  agents: SwarmAgentProgress[]
  findings: AgentFinding[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  labels?: AgentFindingsLabels
  onDismissFinding?: (id: string) => void
  className?: string
}) {
  const [filter, setFilter] = React.useState<FindingFilter>("all")
  const [dismissed, setDismissed] = React.useState<Record<string, boolean>>({})

  const activeFindings = React.useMemo(
    () => initialFindings.filter((f) => !dismissed[f.id]),
    [initialFindings, dismissed],
  )
  const visible = React.useMemo(
    () =>
      filter === "all"
        ? activeFindings
        : activeFindings.filter((f) => (f.severity ?? "info") === filter),
    [activeFindings, filter],
  )

  const critCount = activeFindings.filter((f) => f.severity === "crit").length
  const warnCount = activeFindings.filter((f) => f.severity === "warn").length
  const completeAgents = agents.filter((a) => a.status === "complete" || a.progress >= 1).length

  return (
    <AgentSurface
      data-slot="agent-findings"
      aria-label={labels?.title ?? title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={title} active={completeAgents < agents.length} size="sm" />}
        title={labels?.title ?? title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={critCount > 0 ? "waiting" : completeAgents === agents.length ? "done" : "running"}
            label={critCount > 0 ? `${critCount} Critical` : `${completeAgents}/${agents.length} Ready`}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Agents", value: `${completeAgents}/${agents.length}` },
            { label: "Findings", value: activeFindings.length },
            { label: "Critical", value: critCount },
            { label: "Warnings", value: warnCount },
          ]}
        />
      ) : null}

      <div className="grid gap-2">
        <p className="text-micro">{labels?.swarmHeading ?? "Swarm progress"}</p>
        <div className="grid gap-1.5 sm:grid-cols-2">
          {agents.map((item) => {
            const pct = Math.min(100, Math.max(0, Math.round(item.progress * 100)))
            const active = item.status === "running" || (item.status === undefined && pct < 100)
            return (
              <div key={item.agent} className="grid gap-1.5 rounded-lg bg-muted/35 p-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-foreground">
                    <AgentMark name={item.agent} active={active} size="sm" />
                    <span className="truncate">{item.agent}</span>
                  </span>
                  <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                    {pct}%
                  </span>
                </div>
                <Progress value={pct} className="h-1" />
              </div>
            )
          })}
        </div>
      </div>

      <section className="grid gap-2 border-t border-border/25 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-micro">{labels?.findingsHeading ?? "Findings feed"}</p>
          <div role="tablist" aria-label="Filter findings by severity" className="inline-flex rounded-md bg-muted/45 p-0.5">
            {(["all", "crit", "warn", "info"] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                role="tab"
                aria-selected={filter === sev}
                onClick={() => setFilter(sev)}
                className={cn(
                  "rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/50",
                  filter === sev
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>

        {visible.length > 0 ? (
          <ul className="grid gap-1.5">
            {visible.map((finding) => {
              const sev = finding.severity ?? "info"
              return (
                <li
                  key={finding.id}
                  className={cn(
                    "flex items-start gap-2.5 rounded-lg px-3 py-2.5",
                    sev === "crit" ? "bg-muted/75 shadow-[inset_2px_0_0_var(--foreground)]" : "bg-muted/35",
                  )}
                >
                  <div className="mt-0.5 shrink-0">
                    <SeverityGlyph severity={sev} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      {finding.agent ? (
                        <span className="inline-flex items-center gap-1 font-dotmatrix text-[0.65rem] text-foreground uppercase">
                          <AgentMark name={finding.agent} size="sm" />
                          {finding.agent}
                        </span>
                      ) : null}
                      <span className="font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                        {finding.time}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-foreground">{finding.text}</p>
                  </div>
                  <Button
                    size="icon-xs"
                    variant="ghost"
                    aria-label={`Dismiss finding ${finding.id}`}
                    onClick={() => {
                      setDismissed((prev) => ({ ...prev, [finding.id]: true }))
                      onDismissFinding?.(finding.id)
                    }}
                    className="shrink-0 text-muted-foreground hover:text-foreground"
                  >
                    <X size={12} weight="light" />
                  </Button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="py-3 text-center text-xs text-muted-foreground">
            {labels?.empty ?? "No findings match this filter."}
          </p>
        )}
      </section>
    </AgentSurface>
  )
}

export { AgentFindings }
export type { AgentFinding, AgentFindingsLabels, FindingSeverity, SwarmAgentProgress }
