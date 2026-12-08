import * as React from "react"
import { useReducedMotion } from "motion/react"

import { cn } from "@/lib/utils"

interface AgentRouterAgent {
  name: string
  role?: string
  /** Routing confidence, 0–1. */
  confidence: number
  chosen?: boolean
}

function initials(name: string) {
  return name
    .split(/[\s\-_]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function clamp01(value: number) {
  return Math.min(1, Math.max(0, value))
}

function bestIndex(agents: AgentRouterAgent[]) {
  const flagged = agents.findIndex((agent) => agent.chosen)
  if (flagged >= 0) return flagged
  let best = 0
  agents.forEach((agent, index) => {
    if (agent.confidence > agents[best].confidence) best = index
  })
  return best
}

function AgentRouter({
  request,
  agents,
  fallbackThreshold = 0.5,
  title = "Route request",
  className,
}: {
  request: string
  agents: AgentRouterAgent[]
  /** Below this confidence the request is sent to a person instead. */
  fallbackThreshold?: number
  title?: string
  className?: string
}) {
  const reduceMotion = useReducedMotion()
  const [selected, setSelected] = React.useState(() =>
    agents.length ? bestIndex(agents) : 0,
  )
  const [travelled, setTravelled] = React.useState(false)

  const routeKey = agents.map((a) => `${a.name}:${a.confidence}:${a.chosen ? 1 : 0}`).join("|")
  React.useEffect(() => {
    setSelected(agents.length ? bestIndex(agents) : 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [routeKey])

  React.useEffect(() => {
    if (reduceMotion) {
      setTravelled(true)
      return
    }
    const frame = requestAnimationFrame(() => setTravelled(true))
    return () => cancelAnimationFrame(frame)
  }, [reduceMotion])

  const clampedSelected = Math.min(selected, Math.max(agents.length - 1, 0))
  const current = agents[clampedSelected]
  const belowThreshold = current ? clamp01(current.confidence) < fallbackThreshold : false
  const target = agents.length
    ? ((clampedSelected + 0.5) / agents.length) * 100
    : 0

  return (
    <div
      data-slot="agent-router"
      className={cn(
        "flex w-full flex-col gap-4 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {agents.length} CANDIDATE{agents.length === 1 ? "" : "S"}
        </p>
      </div>

      <div className="rounded-xl bg-muted/50 px-3.5 py-3">
        <p className="text-micro">Request</p>
        <p className="mt-1.5 text-sm font-normal text-foreground">{request}</p>
      </div>

      {agents.length ? (
        <>
          <div aria-hidden className="relative mx-1">
            <div className="h-px w-full bg-border" />
            <span
              className={cn(
                "absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full",
                belowThreshold ? "bg-muted-foreground" : "bg-brand",
              )}
              style={{
                left: travelled ? `${target}%` : "0%",
                transition: reduceMotion
                  ? undefined
                  : "left 900ms var(--ease-smooth)",
              }}
            />
          </div>

          <div className="flex gap-3 overflow-x-auto pb-1">
            {agents.map((agent, index) => {
              const isSelected = index === clampedSelected
              const pct = Math.round(clamp01(agent.confidence) * 100)
              return (
                <div
                  key={`${agent.name}-${index}`}
                  className="flex min-w-36 flex-1 flex-col items-center"
                >
                  <span
                    aria-hidden
                    className={cn(
                      "h-3 w-px",
                      isSelected && !belowThreshold ? "bg-brand" : "bg-border",
                    )}
                  />
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-label={`Route to ${agent.name}, ${pct}% confidence`}
                    onClick={() => setSelected(index)}
                    className={cn(
                      "mt-2 w-full rounded-xl p-3 text-left transition-[background-color,transform] duration-[var(--duration-micro)] ease-[var(--ease-snappy)] outline-none hover:scale-[1.015] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.985]",
                      isSelected
                        ? "bg-brand/10"
                        : "bg-muted/40 hover:bg-muted/60",
                    )}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        aria-hidden
                        className={cn(
                          "flex size-8 shrink-0 items-center justify-center rounded-lg font-dotmatrix text-xs",
                          isSelected
                            ? "bg-brand/15 text-brand"
                            : "bg-muted text-muted-foreground",
                        )}
                      >
                        {initials(agent.name)}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span
                          className={cn(
                            "block truncate text-sm font-normal",
                            isSelected ? "text-foreground" : "text-muted-foreground",
                          )}
                        >
                          {agent.name}
                        </span>
                        {agent.role ? (
                          <span className="block truncate text-xs font-normal text-muted-foreground">
                            {agent.role}
                          </span>
                        ) : null}
                      </span>
                    </span>
                    <span className="mt-2.5 flex items-baseline justify-between gap-2">
                      <span className="text-micro">Confidence</span>
                      <span
                        className={cn(
                          "font-dotmatrix text-xs",
                          isSelected && !belowThreshold
                            ? "text-brand"
                            : "text-muted-foreground",
                        )}
                      >
                        {pct}%
                      </span>
                    </span>
                  </button>
                </div>
              )
            })}
          </div>

          {belowThreshold && current ? (
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 rounded-xl bg-brand/10 px-3.5 py-2.5">
              <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-brand" />
              <p className="text-sm font-normal text-foreground">Sent to a person</p>
              <p className="text-xs font-normal text-muted-foreground">
                Top match{" "}
                <span className="font-dotmatrix text-xs">
                  {current.name.toUpperCase()} · {Math.round(clamp01(current.confidence) * 100)}%
                </span>{" "}
                is below the {Math.round(fallbackThreshold * 100)}% routing threshold.
              </p>
            </div>
          ) : null}
        </>
      ) : (
        <p className="text-sm font-normal text-muted-foreground">
          No agents available to route this request.
        </p>
      )}
    </div>
  )
}

export { AgentRouter }
export type { AgentRouterAgent }
