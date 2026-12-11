import * as React from "react"
import { InfoIcon as Info, TriangleAlertIcon as Warning, XIcon as X } from "@kumi/icons"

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
      <span className="inline-flex items-center gap-1 rounded bg-rx-rose/10 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] uppercase ring-1 ring-rx-rose/30">
        <Warning size={10} weight="fill" className="text-rx-rose" aria-hidden />
        <span className="text-foreground">CRIT</span>
      </span>
    )
  }
  if (severity === "warn") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-rx-amber/10 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] uppercase ring-1 ring-rx-amber/30">
        <Warning size={10} weight="light" className="text-rx-amber" aria-hidden />
        <span className="text-foreground">WARN</span>
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded bg-rx-sky/10 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] uppercase ring-1 ring-rx-sky/25">
      <Info size={10} weight="light" className="text-rx-sky" aria-hidden />
      <span className="text-muted-foreground">INFO</span>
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
  const [exiting, setExiting] = React.useState<Record<string, boolean>>({})

  // Progress meters fill once on mount instead of snapping to their value.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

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

  function dismissFinding(id: string) {
    setExiting((prev) => ({ ...prev, [id]: true }))
    onDismissFinding?.(id)
  }

  function finishExit(id: string) {
    setDismissed((prev) => ({ ...prev, [id]: true }))
    setExiting((prev) => {
      const next = { ...prev }
      delete next[id]
      return next
    })
  }

  // Fallback: if the exit animation never reports (reduced motion, jsdom,
  // interrupted animation), settle the dismissal after the exit duration
  // instead of leaving the row stuck in its exiting state.
  React.useEffect(() => {
    const ids = Object.keys(exiting)
    if (ids.length === 0) return
    const timer = window.setTimeout(() => ids.forEach(finishExit), 320)
    return () => window.clearTimeout(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exiting])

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
            {
              label: "Findings",
              value: (
                <span key={activeFindings.length} className="s02-pop-in inline-block tabular-nums">
                  {activeFindings.length}
                </span>
              ),
            },
            {
              label: "Critical",
              value: (
                <span key={`crit-${critCount}`} className="s02-pop-in inline-block tabular-nums">
                  {critCount}
                </span>
              ),
            },
            {
              label: "Warnings",
              value: (
                <span key={`warn-${warnCount}`} className="s02-pop-in inline-block tabular-nums">
                  {warnCount}
                </span>
              ),
            },
          ]}
        />
      ) : null}

      <div className="grid gap-2">
        <p className="text-micro">{labels?.swarmHeading ?? "Swarm progress"}</p>
        <div className="s02-list-in grid gap-1.5 sm:grid-cols-2">
          {agents.map((item) => {
            const pct = Math.min(100, Math.max(0, Math.round(item.progress * 100)))
            const active = item.status === "running" || (item.status === undefined && pct < 100)
            return (
              <div key={item.agent} className="grid gap-1.5 rounded-lg bg-muted/35 p-2.5 transition-colors duration-200 ease-[var(--ease-snappy)]">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-xs text-foreground">
                    <AgentMark name={item.agent} active={active} size="sm" />
                    <span className="truncate">{item.agent}</span>
                  </span>
                  <span
                    key={pct}
                    className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums motion-reduce:animate-none"
                  >
                    {pct}%
                  </span>
                </div>
                <Progress value={mounted ? pct : 0} className="h-1" />
              </div>
            )
          })}
        </div>
      </div>

      <section className="grid gap-2 border-t border-border/25 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-micro">{labels?.findingsHeading ?? "Findings feed"}</p>
          <div
            role="tablist"
            aria-label="Filter findings by severity"
            className="inline-flex max-w-full overflow-x-auto overscroll-contain rounded-md bg-muted/45 p-0.5"
          >
            {(["all", "crit", "warn", "info"] as const).map((sev) => (
              <button
                key={sev}
                type="button"
                role="tab"
                aria-selected={filter === sev}
                data-active={filter === sev || undefined}
                onClick={() => setFilter(sev)}
                className={cn(
                  "min-h-8 rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-ring/50 max-sm:min-h-11",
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
          <ul key={filter} className="grid gap-1.5">
            {visible.map((finding, index) => {
              const sev = finding.severity ?? "info"
              const isExiting = Boolean(exiting[finding.id])
              return (
                <li
                  key={finding.id}
                  data-state={isExiting ? "exiting" : "open"}
                  onAnimationEnd={(event) => {
                    if (isExiting && event.target === event.currentTarget) finishExit(finding.id)
                  }}
                  style={isExiting ? undefined : { animationDelay: `${Math.min(index * 30, 300)}ms` }}
                  className={cn(
                    "flex items-start gap-2.5 rounded-lg px-3 py-2.5 transition-[background-color,opacity,transform] duration-200 ease-[var(--ease-snappy)]",
                    sev === "crit" ? "bg-muted/75 shadow-[inset_2px_0_0_var(--rx-rose)]" : "bg-muted/35",
                    isExiting
                      ? "s02-pop-out pointer-events-none motion-reduce:animate-none"
                      : "s02-pop-in [animation-duration:300ms] motion-reduce:animate-none",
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
                    onClick={() => dismissFinding(finding.id)}
                    disabled={isExiting}
                    className="shrink-0 text-muted-foreground hover:text-foreground max-sm:size-11"
                  >
                    <X size={12} weight="light" />
                  </Button>
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="s02-pop-in py-3 text-center text-xs text-muted-foreground">
            {labels?.empty ?? "No findings match this filter."}
          </p>
        )}
      </section>
    </AgentSurface>
  )
}

export { AgentFindings }
export type { AgentFinding, AgentFindingsLabels, FindingSeverity, SwarmAgentProgress }
