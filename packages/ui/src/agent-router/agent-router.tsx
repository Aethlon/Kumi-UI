import * as React from "react"
import { Compass, User } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Progress } from "../progress/progress"
import { cn } from "@kumi/utils"

interface AgentRouterAgent {
  name: string
  role?: string
  confidence: number
  chosen?: boolean
}

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value))
}

function AgentRouter({
  request,
  agents,
  fallbackThreshold = 0.5,
  title = "Request router",
  subtitle,
  showTelemetry = true,
  className,
}: {
  request: string
  agents: AgentRouterAgent[]
  fallbackThreshold?: number
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const defaultIndex = React.useMemo(() => {
    const explicit = agents.findIndex((a) => a.chosen)
    if (explicit >= 0) return explicit
    let best = 0
    agents.forEach((a, i) => {
      if (a.confidence > (agents[best]?.confidence ?? -1)) best = i
    })
    return best
  }, [agents])

  const [selected, setSelected] = React.useState(defaultIndex)
  const current = agents[selected] ?? agents[0]
  const currentPct = current ? Math.round(clamp01(current.confidence) * 100) : 0
  const belowThreshold = current ? clamp01(current.confidence) < fallbackThreshold : false

  return (
    <AgentSurface
      data-slot="agent-router"
      aria-label={title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Compass size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={belowThreshold ? "waiting" : "done"}
            label={belowThreshold ? "Human fallback" : `→ ${current?.name ?? "None"}`}
          />
        }
      />

      <div className="rounded-lg bg-muted/35 px-3 py-2.5">
        <p className="text-micro mb-1">Incoming prompt</p>
        <p className="text-sm leading-snug text-foreground">{request}</p>
      </div>

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Candidates", value: agents.length },
            { label: "Target", value: belowThreshold ? "Operator" : (current?.name ?? "—") },
            { label: "Confidence", value: `${currentPct}%` },
            { label: "Threshold", value: `${Math.round(fallbackThreshold * 100)}%` },
          ]}
        />
      ) : null}

      {agents.length > 0 ? (
        <>
          <div className="grid gap-2 sm:grid-cols-2">
            {agents.map((agent, index) => {
              const pct = Math.round(clamp01(agent.confidence) * 100)
              const isSelected = index === selected
              return (
                <button
                  key={`${agent.name}-${index}`}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`Route to ${agent.name}, ${pct}% confidence`}
                  onClick={() => setSelected(index)}
                  className={cn(
                    "flex flex-col gap-2 rounded-xl p-3 text-left transition-all duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                    isSelected
                      ? "bg-muted/80 shadow-[var(--shadow-surface)]"
                      : "bg-muted/30 hover:bg-muted/50",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <AgentMark name={agent.name} active={isSelected && !belowThreshold} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm text-foreground">{agent.name}</p>
                        {agent.role ? (
                          <p className="truncate text-[0.72rem] text-muted-foreground">{agent.role}</p>
                        ) : null}
                      </div>
                    </div>
                    <span className="shrink-0 font-dotmatrix text-xs text-foreground tabular-nums">
                      {pct}%
                    </span>
                  </div>
                  <Progress value={pct} className="h-1" />
                </button>
              )
            })}
          </div>

          {belowThreshold && current ? (
            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/65 px-3 py-2.5 shadow-[inset_2px_0_0_var(--foreground)]">
              <User size={14} weight="light" className="shrink-0 text-foreground" aria-hidden />
              <p className="min-w-0 flex-1 text-xs text-foreground">
                Escalating to person — top match{" "}
                <span className="font-dotmatrix">
                  {current.name.toUpperCase()} ({currentPct}%)
                </span>{" "}
                is below {Math.round(fallbackThreshold * 100)}% confidence gate.
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <p className="py-3 text-center text-xs text-muted-foreground">
          No candidate agents available.
        </p>
      )}
    </AgentSurface>
  )
}

export { AgentRouter }
export type { AgentRouterAgent }
