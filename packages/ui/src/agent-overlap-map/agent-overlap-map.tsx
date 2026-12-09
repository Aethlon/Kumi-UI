import * as React from "react"
import { Intersect, Warning } from "@phosphor-icons/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { cn } from "@kumi/utils"

interface OverlapConflict {
  id: string
  resource: string
  agents: string[]
  urgency: "critical" | "high" | "low"
  summary: string
}

function AgentOverlapMap({
  conflicts,
  title = "Agent collisions",
  subtitle,
  showTelemetry = true,
  onResolve,
  className,
}: {
  conflicts: OverlapConflict[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  onResolve?: (conflictId: string) => void
  className?: string
}) {
  const sorted = React.useMemo(() => {
    const rank = { critical: 0, high: 1, low: 2 }
    return [...conflicts].sort((a, b) => rank[a.urgency] - rank[b.urgency])
  }, [conflicts])

  const [selectedId, setSelectedId] = React.useState<string | null>(sorted[0]?.id ?? null)
  const [resolvedIds, setResolvedIds] = React.useState<Record<string, boolean>>({})

  const uniqueAgents = React.useMemo(
    () => Array.from(new Set(sorted.flatMap((c) => c.agents))),
    [sorted],
  )
  const active = sorted.find((c) => c.id === selectedId) ?? sorted[0]
  const openCount = sorted.filter((c) => !resolvedIds[c.id]).length

  return (
    <AgentSurface
      data-slot="agent-overlap-map"
      aria-label={title}
      className={cn("max-w-xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Intersect size={16} weight="light" className="text-foreground" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={openCount > 0 ? "waiting" : "done"}
            label={openCount > 0 ? `${openCount} Contended` : "Clear"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Open", value: openCount },
            { label: "Agents", value: uniqueAgents.length },
            { label: "Resolved", value: sorted.length - openCount },
          ]}
        />
      ) : null}

      <div className="flex flex-wrap gap-1.5">
        {uniqueAgents.map((agent) => {
          const hit = active?.agents.includes(agent)
          return (
            <span
              key={agent}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-dotmatrix text-xs transition-colors duration-200",
                hit ? "bg-foreground text-background" : "bg-muted/40 text-muted-foreground",
              )}
            >
              <AgentMark name={agent} active={Boolean(hit)} solid={Boolean(hit)} size="sm" />
              {agent}
            </span>
          )
        })}
      </div>

      <ul className="grid gap-1.5">
        {sorted.map((conflict) => {
          const selected = active?.id === conflict.id
          const resolved = Boolean(resolvedIds[conflict.id])
          return (
            <li key={conflict.id}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => setSelectedId(conflict.id)}
                className={cn(
                  "flex min-h-11 w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "bg-muted/30 hover:bg-muted/50",
                  resolved && "opacity-55",
                )}
              >
                <span className="flex min-w-0 items-start gap-2.5">
                  <Warning size={15} weight="light" className="mt-0.5 shrink-0 text-foreground" aria-hidden />
                  <span className="min-w-0">
                    <span className="block truncate font-dotmatrix text-xs text-foreground">
                      {conflict.resource}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground">
                      {conflict.summary}
                    </span>
                  </span>
                </span>
                <Badge
                  variant={conflict.urgency === "critical" && !resolved ? "default" : "outline"}
                  className="shrink-0 font-dotmatrix text-[0.62rem] uppercase"
                >
                  {resolved ? "resolved" : conflict.urgency}
                </Badge>
              </button>
            </li>
          )
        })}
      </ul>

      {active && !resolvedIds[active.id] ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/25 pt-2.5">
          <span className="font-dotmatrix text-[0.65rem] text-muted-foreground">
            CONTENDED BY {active.agents.join(" & ").toUpperCase()}
          </span>
          <Button
            size="sm"
            variant="secondary"
            onClick={() => {
              setResolvedIds((prev) => ({ ...prev, [active.id]: true }))
              onResolve?.(active.id)
            }}
          >
            Arbitrate {active.resource}
          </Button>
        </div>
      ) : null}
    </AgentSurface>
  )
}

export { AgentOverlapMap }
export type { OverlapConflict }
