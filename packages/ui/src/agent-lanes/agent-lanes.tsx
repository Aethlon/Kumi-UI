import * as React from "react"
import { TimerIcon as Timer } from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  AgentTelemetryStrip,
} from "../agent-ui"
import { cn } from "@kumi/utils"

type AgentLaneEventStatus = "running" | "done" | "blocked" | "pending"

interface AgentLaneEvent {
  start: number
  duration: number
  label: string
  status?: AgentLaneEventStatus
}

interface AgentLane {
  name: string
  role?: string
  events: AgentLaneEvent[]
}

const DEFAULT_RULER = ["0s", "20s", "40s", "1m", "now"] as const

const EVENT_COLORS: Record<AgentLaneEventStatus, { bar: string; hatch: string }> = {
  running: {
    bar: "border-rx-sky/50 bg-rx-sky/20 text-foreground",
    hatch: "color-mix(in srgb, var(--rx-sky) 24%, transparent)",
  },
  done: {
    bar: "border-rx-emerald/45 bg-rx-emerald/15 text-foreground",
    hatch: "color-mix(in srgb, var(--rx-emerald) 20%, transparent)",
  },
  blocked: {
    bar: "border-dashed border-rx-amber/65 bg-rx-amber/12 text-rx-amber",
    hatch: "color-mix(in srgb, var(--rx-amber) 20%, transparent)",
  },
  pending: {
    bar: "border-dashed border-border/55 bg-muted/30 text-muted-foreground",
    hatch: "transparent",
  },
}

function AgentLanes({
  agents,
  ruler = DEFAULT_RULER,
  title = "Execution roadmap",
  subtitle,
  showTelemetry = true,
  className,
}: {
  agents: AgentLane[]
  ruler?: readonly string[]
  title?: string
  subtitle?: string
  showTelemetry?: boolean
  className?: string
}) {
  const [selected, setSelected] = React.useState<{ agent: string; event: AgentLaneEvent } | null>(
    () => {
      for (const a of agents) {
        const running = a.events.find((e) => e.status === "running" || e.status === "blocked")
        if (running) return { agent: a.name, event: running }
      }
      return agents[0]?.events[0] ? { agent: agents[0].name, event: agents[0].events[0] } : null
    },
  )

  // Segments sweep in from the left once on mount, staggered <=300ms.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])

  const allEvents = agents.flatMap((a) => a.events)
  const runningCount = allEvents.filter((e) => e.status === "running").length
  const blockedCount = allEvents.filter((e) => e.status === "blocked").length

  return (
    <AgentSurface
      data-slot="agent-lanes"
      aria-label={title}
      className={cn("max-w-3xl", className)}
    >
      <AgentSurfaceHeader
        icon={<Timer size={16} weight="light" className="text-rx-sky" aria-hidden />}
        title={title}
        subtitle={subtitle}
        right={
          <AgentStatusPill
            status={blockedCount > 0 ? "waiting" : runningCount > 0 ? "running" : "done"}
            label={blockedCount > 0 ? `${blockedCount} Blocked` : runningCount > 0 ? `${runningCount} Running` : "Idle"}
          />
        }
      />

      {showTelemetry ? (
        <AgentTelemetryStrip
          cells={[
            { label: "Lanes", value: agents.length },
            { label: "Segments", value: allEvents.length },
            { label: "Running", value: runningCount },
            { label: "Blocked", value: blockedCount },
          ]}
        />
      ) : null}

      <div className="overflow-x-auto overscroll-x-contain pb-1">
        <div className="grid min-w-[540px] gap-3">
          <div className="grid grid-cols-[9.5rem_minmax(0,1fr)] items-center gap-3">
            <span className="text-micro">Lane</span>
            <div className="flex items-center justify-between font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
              {ruler.map((tick, index) => (
                <span
                  key={`${tick}-${index}`}
                  className={cn(
                    index === ruler.length - 1 &&
                      "rounded bg-rx-violet/20 px-1.5 py-0.5 text-rx-violet",
                  )}
                >
                  {tick}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-2.5">
            {agents.map((lane) => (
              <div
                key={lane.name}
                className="grid grid-cols-[9.5rem_minmax(0,1fr)] items-center gap-3"
              >
                <div className="flex min-w-0 items-center gap-2">
                  <AgentMark
                    name={lane.name}
                    active={lane.events.some((e) => e.status === "running")}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs text-foreground">{lane.name}</p>
                    {lane.role ? (
                      <p className="truncate text-[0.7rem] text-muted-foreground">{lane.role}</p>
                    ) : null}
                  </div>
                </div>

                <div className="relative h-11 rounded-lg border border-border/25 bg-background/60 sm:h-8">
                  {lane.events.map((event, idx) => {
                    const status = event.status ?? "done"
                    const colors = EVENT_COLORS[status]
                    const left = Math.max(0, Math.min(1, event.start)) * 100
                    const width = Math.max(4, Math.min(100 - left, event.duration * 100))
                    const isSelected =
                      selected?.agent === lane.name && selected?.event.label === event.label

                    return (
                      <button
                        key={`${event.label}-${idx}`}
                        type="button"
                        aria-pressed={isSelected}
                        aria-label={`${event.label} (${status})`}
                        onClick={() => setSelected({ agent: lane.name, event })}
                        title={`${event.label} (${status})`}
                        className={cn(
                          "absolute inset-y-1 flex items-center overflow-hidden rounded-[5px] border text-left transition-[box-shadow,background-color] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.99] focus-visible:ring-2 focus-visible:ring-ring/50 max-sm:inset-y-0",
                          colors.bar,
                          isSelected && "ring-2 ring-foreground",
                        )}
                        style={{ left: `${left}%`, width: `${width}%` }}
                      >
                        <span
                          aria-hidden
                          className="absolute inset-0 origin-left rounded-[5px] transition-transform duration-500 ease-[var(--ease-smooth)]"
                          data-grown={mounted || undefined}
                          style={{
                            transform: mounted ? "scaleX(1)" : "scaleX(0)",
                            transitionDelay: `${Math.min(idx * 40, 300)}ms`,
                            backgroundImage:
                              status !== "pending"
                                ? `repeating-linear-gradient(-45deg, transparent, transparent 4px, ${colors.hatch} 4px, ${colors.hatch} 6px)`
                                : undefined,
                          }}
                        />
                        <span
                          aria-hidden
                          className="relative mx-1.5 size-1.5 shrink-0 rotate-45 bg-foreground"
                        />
                        {width >= 16 ? (
                          <span className="relative truncate pr-1.5 font-dotmatrix text-[0.6rem]">
                            {event.label}
                          </span>
                        ) : null}
                      </button>
                    )
                  })}
                  <span
                    aria-hidden
                    className="absolute -top-1 -bottom-1 right-0 w-px bg-rx-violet/70"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div
        key={selected ? `${selected.agent}-${selected.event.label}` : "empty"}
        data-slot="agent-lanes-detail"
        className="s02-pop-in flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/25 bg-muted/30 px-3 py-2 text-xs motion-reduce:animate-none"
      >
        {selected ? (
          <>
            <span className="truncate text-foreground">
              <span className="font-dotmatrix text-rx-sky">{selected.agent} · </span>
              {selected.event.label}
            </span>
            <span className="font-dotmatrix text-[0.65rem] text-muted-foreground uppercase tabular-nums">
              {selected.event.status ?? "done"} · START {Math.round(selected.event.start * 100)}% · SPAN{" "}
              {Math.round(selected.event.duration * 100)}%
            </span>
          </>
        ) : (
          <span className="text-muted-foreground">Select a lane segment to inspect</span>
        )}
      </div>
    </AgentSurface>
  )
}

export { AgentLanes }
export type { AgentLane, AgentLaneEvent, AgentLaneEventStatus }
