import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { IntersectIcon as Intersect, TriangleAlertIcon as Warning } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { Badge } from "../badge/badge"
import { Button } from "../button/button"
import { easeSnappy } from "@kumi/ui/motion"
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
  const reduceMotion = useReducedMotion()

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
              data-agent={agent}
              data-hit={hit || undefined}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-dotmatrix text-xs transition-[background-color,color,transform] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                hit
                  ? "s02-check-pop bg-foreground text-background"
                  : "bg-muted/40 text-muted-foreground",
              )}
            >
              <AgentMark name={agent} active={Boolean(hit)} solid={Boolean(hit)} size="sm" />
              {agent}
            </span>
          )
        })}
      </div>

      <ul className="s02-list-in grid max-h-80 gap-1.5 overflow-y-auto overscroll-contain pr-0.5">
        <AnimatePresence initial={false}>
          {sorted.map((conflict) => {
            const selected = active?.id === conflict.id
            const resolved = Boolean(resolvedIds[conflict.id])
            return (
              <motion.li
                key={conflict.id}
                layout={!reduceMotion}
                initial={false}
                exit={reduceMotion ? undefined : { opacity: 0, height: 0, marginTop: 0 }}
                transition={easeSnappy}
              >
              <button
                type="button"
                aria-pressed={selected}
                data-conflict-id={conflict.id}
                data-resolved={resolved || undefined}
                onClick={() => setSelectedId(conflict.id)}
                className={cn(
                  "flex min-h-11 w-full items-start justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-[background-color,color,transform,opacity] duration-200 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.995] motion-reduce:transition-none motion-reduce:active:scale-100",
                  selected
                    ? "bg-muted/75 shadow-[var(--shadow-surface)]"
                    : "bg-muted/30 hover:bg-muted/50",
                  resolved && "opacity-55",
                )}
              >
                <span className="flex min-w-0 items-start gap-2.5">
                  <Warning
                    size={15}
                    weight="light"
                    aria-hidden
                    className={cn(
                      "mt-0.5 shrink-0 transition-colors duration-200 motion-reduce:transition-none",
                      resolved
                        ? "text-rx-emerald"
                        : conflict.urgency === "critical"
                          ? "text-rx-rose"
                          : conflict.urgency === "high"
                            ? "text-rx-amber"
                            : "text-muted-foreground",
                    )}
                  />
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
                  key={resolved ? "resolved" : conflict.urgency}
                  variant="outline"
                  className={cn(
                    "s02-pop-in shrink-0 font-dotmatrix text-[0.62rem] uppercase motion-reduce:animate-none",
                    resolved
                      ? "border-rx-emerald/40 bg-rx-emerald/12 text-rx-emerald"
                      : conflict.urgency === "critical"
                        ? "border-rx-rose/40 bg-rx-rose/12 text-rx-rose"
                        : conflict.urgency === "high"
                          ? "border-rx-amber/40 bg-rx-amber/12 text-rx-amber"
                          : "border-border/40 bg-muted/40 text-muted-foreground",
                  )}
                >
                  {resolved ? "resolved" : conflict.urgency}
                </Badge>
              </button>
              </motion.li>
            )
          })}
        </AnimatePresence>
        {sorted.length === 0 ? (
          <li className="s02-pop-in rounded-xl bg-muted/30 px-3 py-4 text-xs text-muted-foreground motion-reduce:animate-none">
            No collisions detected
          </li>
        ) : null}
      </ul>

      <div
        data-slot="agent-overlap-footer"
        data-open={active && !resolvedIds[active.id] ? true : undefined}
        aria-hidden={active && !resolvedIds[active.id] ? undefined : true}
        inert={active && !resolvedIds[active.id] ? undefined : true}
        className={cn(
          "grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-smooth)] motion-reduce:transition-none",
          active && !resolvedIds[active.id]
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="min-h-0 overflow-hidden">
          {active ? (
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/25 pt-2.5">
              <span className="min-w-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                CONTENDED BY {active.agents.join(" & ").toUpperCase()}
              </span>
              <Button
                size="sm"
                variant="secondary"
                className="pointer-coarse:min-h-11"
                onClick={() => {
                  setResolvedIds((prev) => ({ ...prev, [active.id]: true }))
                  onResolve?.(active.id)
                }}
              >
                Arbitrate {active.resource}
              </Button>
            </div>
          ) : null}
        </div>
      </div>
    </AgentSurface>
  )
}

export { AgentOverlapMap }
export type { OverlapConflict }
