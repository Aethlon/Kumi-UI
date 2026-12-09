import * as React from "react"
import { Warning } from "@phosphor-icons/react"

import { Badge } from "../badge/badge"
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
  onResolve,
  className,
}: {
  conflicts: OverlapConflict[]
  title?: string
  onResolve?: (conflictId: string) => void
  className?: string
}) {
  const [selectedId, setSelectedId] = React.useState<string | null>(
    conflicts[0]?.id ?? null,
  )
  const [resolvedIds, setResolvedIds] = React.useState<Record<string, boolean>>({})

  const sorted = React.useMemo(() => {
    const rank = { critical: 0, high: 1, low: 2 }
    return [...conflicts].sort((a, b) => rank[a.urgency] - rank[b.urgency])
  }, [conflicts])

  const uniqueAgents = React.useMemo(
    () => Array.from(new Set(sorted.flatMap((c) => c.agents))),
    [sorted],
  )
  const active = sorted.find((c) => c.id === selectedId) ?? sorted[0]

  return (
    <section
      data-slot="agent-overlap-map"
      aria-label={title}
      className={cn(
        "flex w-full max-w-xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-micro">{title}</p>
        <span className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {sorted.filter((c) => !resolvedIds[c.id]).length} OPEN · {uniqueAgents.length} AGENTS
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {uniqueAgents.map((agent) => {
          const hit = active?.agents.includes(agent)
          return (
            <span
              key={agent}
              className={cn(
                "rounded-md px-2 py-1 font-dotmatrix text-xs transition-colors duration-200",
                hit
                  ? "bg-foreground text-background"
                  : "bg-muted/45 text-muted-foreground",
              )}
            >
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
                    ? "bg-muted/65 shadow-[var(--shadow-surface)]"
                    : "bg-muted/30 hover:bg-muted/45",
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
                  variant={conflict.urgency === "critical" ? "default" : "outline"}
                  className="shrink-0 font-dotmatrix text-[0.65rem] uppercase"
                >
                  {resolved ? "resolved" : conflict.urgency}
                </Badge>
              </button>
            </li>
          )
        })}
      </ul>

      {active && !resolvedIds[active.id] ? (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => {
              setResolvedIds((prev) => ({ ...prev, [active.id]: true }))
              onResolve?.(active.id)
            }}
            className="inline-flex min-h-9 items-center rounded-lg bg-secondary px-3 text-xs text-foreground shadow-[var(--shadow-surface)] transition-colors hover:bg-accent focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none sm:min-h-7"
          >
            Arbitrate {active.resource}
          </button>
        </div>
      ) : null}
    </section>
  )
}

export { AgentOverlapMap }
export type { OverlapConflict }
