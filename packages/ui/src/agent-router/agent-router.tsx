import * as React from "react"
import { CompassIcon as Compass, UserIcon as User } from "@kumi/icons"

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
          <span aria-live="polite" className="inline-flex">
            <AgentStatusPill
              status={belowThreshold ? "waiting" : "done"}
              label={belowThreshold ? "Human fallback" : `→ ${current?.name ?? "None"}`}
            />
          </span>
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
          <div className="s02-list-in grid gap-2 sm:grid-cols-2">
            {agents.map((agent, index) => {
              const pct = Math.round(clamp01(agent.confidence) * 100)
              const isSelected = index === selected
              return (
                <button
                  key={`${agent.name}-${index}`}
                  type="button"
                  aria-pressed={isSelected}
                  aria-label={`Route to ${agent.name}, ${pct}% confidence`}
                  data-selected={isSelected || undefined}
                  onClick={() => setSelected(index)}
                  className={cn(
                    "flex min-h-11 flex-col gap-2 rounded-xl p-3 text-left outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99]",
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
                    <span
                      key={pct}
                      className="inline-block shrink-0 animate-[s02-fade-in_180ms_var(--ease-snappy)] font-dotmatrix text-xs text-foreground tabular-nums motion-reduce:animate-none"
                    >
                      {pct}%
                    </span>
                  </div>
                  <Progress value={pct} className="h-1" />
                </button>
              )
            })}
          </div>

          <div
            data-slot="agent-router-fallback"
            data-state={belowThreshold && current ? "open" : "closed"}
            inert={!(belowThreshold && current)}
            className={cn(
              "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
              belowThreshold && current
                ? "[grid-template-rows:1fr] opacity-100"
                : "[grid-template-rows:0fr] opacity-0",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/65 px-3 py-2.5 shadow-[inset_2px_0_0_var(--foreground)]">
                <User size={14} weight="light" className="shrink-0 text-foreground" aria-hidden />
                <p className="min-w-0 flex-1 text-xs text-foreground">
                  Escalating to person — top match{" "}
                  <span className="font-dotmatrix">
                    {current?.name.toUpperCase()} ({currentPct}%)
                  </span>{" "}
                  is below {Math.round(fallbackThreshold * 100)}% confidence gate.
                </p>
              </div>
            </div>
          </div>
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
