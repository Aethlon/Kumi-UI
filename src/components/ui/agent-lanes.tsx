import { Timer } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

type AgentLaneEventStatus = "running" | "done" | "blocked" | "pending"

interface AgentLaneEvent {
  /** start offset as a 0–1 fraction of the run window (values above 1 are read as percent) */
  start: number
  /** duration as a 0–1 fraction of the run window (values above 1 are read as percent) */
  duration: number
  label: string
  status?: AgentLaneEventStatus
}

interface AgentLane {
  name: string
  role?: string
  events: AgentLaneEvent[]
}

const DEFAULT_RULER = ["0s", "30s", "1m", "1m 30s", "2m", "now"]

const EVENT_BARS: Record<AgentLaneEventStatus, string> = {
  running: "bg-brand text-brand-foreground s02-breathe",
  done: "bg-foreground/25 text-foreground",
  blocked: "bg-rx-amber text-background",
  pending: "bg-muted-foreground/15 text-muted-foreground",
}

function initials(name: string) {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function toPercent(value: number): number {
  const pct = value <= 1 ? value * 100 : value
  return Math.min(100, Math.max(0, pct))
}

function AgentLanes({
  agents,
  title = "Agent lanes",
  ruler = DEFAULT_RULER,
  className,
}: {
  agents: AgentLane[]
  title?: string
  /** mono tick labels, spaced evenly across the window; the last tick sits on the now line */
  ruler?: string[]
  className?: string
}) {
  return (
    <div
      data-slot="agent-lanes"
      className={cn(
        "flex w-full max-w-2xl flex-col gap-3 rounded-2xl bg-card p-4 shadow-[var(--shadow-card)]",
        className,
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Timer weight="light" className="size-4 shrink-0 text-brand" aria-hidden />
          <p className="text-sm font-normal text-foreground">{title}</p>
        </div>
        <p className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {agents.length} {agents.length === 1 ? "AGENT" : "AGENTS"}
        </p>
      </div>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-center gap-3" aria-hidden>
          <span className="w-36 shrink-0 sm:w-44" />
          <div className="relative flex flex-1 justify-between font-dotmatrix text-[0.65rem] text-muted-foreground">
            {ruler.map((tick, index) => (
              <span
                key={`${tick}-${index}`}
                className={cn(
                  index === ruler.length - 1 && "text-brand",
                  index > 0 && index < ruler.length - 1 && "hidden sm:block",
                )}
              >
                {tick}
              </span>
            ))}
          </div>
        </div>

        {agents.map((agent) => (
          <div key={agent.name} className="flex items-center gap-3">
            <div className="flex w-36 min-w-0 shrink-0 items-center gap-2.5 sm:w-44">
              <span
                aria-hidden
                className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted font-dotmatrix text-xs text-foreground"
              >
                {initials(agent.name)}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-sm font-normal text-foreground">{agent.name}</span>
                {agent.role ? (
                  <span className="block truncate text-xs font-normal text-muted-foreground">{agent.role}</span>
                ) : null}
              </span>
            </div>
            <div className="relative h-7 min-w-0 flex-1 rounded-md bg-muted/40">
              {agent.events.map((event, index) => {
                const status = event.status ?? "done"
                const left = toPercent(event.start)
                const width = Math.max(2, Math.min(100 - left, toPercent(event.duration)))
                return (
                  <div
                    key={`${event.label}-${index}`}
                    title={`${event.label} · ${status}`}
                    data-status={status}
                    className={cn(
                      "absolute top-1/2 flex h-4 -translate-y-1/2 items-center overflow-hidden rounded-full transition-[width,left] duration-500 ease-[var(--ease-smooth)]",
                      EVENT_BARS[status],
                    )}
                    style={{ left: `${left}%`, width: `${width}%` }}
                  >
                    {width >= 18 ? (
                      <span className="truncate px-2 font-dotmatrix text-[0.65rem]">{event.label}</span>
                    ) : null}
                  </div>
                )
              })}
              <span
                aria-hidden
                title="Now"
                className="absolute -top-1.5 -bottom-1.5 right-0 w-px bg-brand/70"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5" aria-label="Event status legend">
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-brand" /> RUNNING
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-foreground/25" /> DONE
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-rx-amber" /> BLOCKED
        </span>
        <span className="inline-flex items-center gap-1.5 font-dotmatrix text-[0.65rem] text-muted-foreground">
          <span aria-hidden className="size-2 rounded-full bg-muted-foreground/15" /> PENDING
        </span>
      </div>
    </div>
  )
}

export { AgentLanes }
export type { AgentLane, AgentLaneEvent, AgentLaneEventStatus }
