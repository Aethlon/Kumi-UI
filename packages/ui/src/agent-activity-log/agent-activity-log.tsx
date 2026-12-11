import * as React from "react"
import {
  ArrowBendDownRightIcon as ArrowBendDownRight,
  QuestionIcon as Question,
  TerminalWindowIcon as TerminalWindow,
} from "@kumi/icons"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  resolveAgentTone,
} from "../agent-ui"
import { cn } from "@kumi/utils"

type AgentActivityKind = "step" | "tool" | "handoff" | "question"
type ActivityFilter = "all" | AgentActivityKind

interface AgentActivityEvent {
  time: string
  kind?: AgentActivityKind
  actor?: string
  text: string
  detail?: string
}

interface AgentActivityLogLabels {
  title?: string
  all?: string
  step?: string
  tool?: string
  handoff?: string
  question?: string
  empty?: string
}

const LANE_STROKE = [
  "var(--rx-sky)",
  "var(--rx-violet)",
  "var(--rx-rose)",
  "var(--rx-emerald)",
  "var(--rx-amber)",
] as const

const LANE_DOT = [
  "bg-rx-sky",
  "bg-rx-violet",
  "bg-rx-rose",
  "bg-rx-emerald",
  "bg-rx-amber",
] as const

function KindBadge({ kind }: { kind: AgentActivityKind }) {
  if (kind === "tool") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-rx-cyan/12 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-rx-cyan uppercase">
        <TerminalWindow size={10} weight="light" aria-hidden />
        Tool
      </span>
    )
  }
  if (kind === "handoff") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-rx-violet/12 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-rx-violet uppercase">
        <ArrowBendDownRight size={10} weight="light" aria-hidden />
        Handoff
      </span>
    )
  }
  if (kind === "question") {
    return (
      <span className="inline-flex items-center gap-1 rounded bg-rx-amber/15 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-rx-amber uppercase">
        <Question size={10} weight="light" aria-hidden />
        Question
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1 rounded bg-muted/60 px-1.5 py-0.5 font-dotmatrix text-[0.6rem] text-muted-foreground uppercase">
      Step
    </span>
  )
}

function AgentActivityLog({
  events,
  title = "Activity",
  subtitle,
  labels,
  className,
}: {
  events: AgentActivityEvent[]
  title?: string
  subtitle?: string
  labels?: AgentActivityLogLabels
  className?: string
}) {
  const [filter, setFilter] = React.useState<ActivityFilter>("all")
  const [expandedIdx, setExpandedIdx] = React.useState<number | null>(null)
  const idPrefix = React.useId()

  const questionsCount = events.filter((e) => e.kind === "question").length
  const visible = React.useMemo(
    () => (filter === "all" ? events : events.filter((e) => (e.kind ?? "step") === filter)),
    [events, filter],
  )

  const actorLaneMap = React.useMemo(() => {
    const map = new Map<string, number>()
    let next = 0
    events.forEach((ev) => {
      const actor = ev.actor ?? "System"
      if (!map.has(actor)) {
        map.set(actor, next % 3)
        next += 1
      }
    })
    return map
  }, [events])

  const filterLabels: { key: ActivityFilter; label: string }[] = [
    { key: "all", label: labels?.all ?? "All" },
    { key: "step", label: labels?.step ?? "Steps" },
    { key: "tool", label: labels?.tool ?? "Tools" },
    { key: "handoff", label: labels?.handoff ?? "Handoffs" },
    { key: "question", label: labels?.question ?? "Questions" },
  ]

  return (
    <AgentSurface
      data-slot="agent-activity-log"
      aria-label={labels?.title ?? title}
      className={cn("max-w-2xl", className)}
    >
      <AgentSurfaceHeader
        icon={<AgentMark name={title} active={events.length > 0} tone="sky" size="sm" />}
        title={labels?.title ?? title}
        subtitle={
          subtitle ?? (
            <span key={events.length} className="s02-pop-in inline-block">
              {events.length} events
            </span>
          )
        }
        right={
          <AgentStatusPill
            status={questionsCount > 0 ? "waiting" : "running"}
            label={questionsCount > 0 ? `${questionsCount} Question` : `${events.length} Events`}
          />
        }
      />

      <div
        role="tablist"
        aria-label="Filter activity events"
        className="flex flex-wrap items-center gap-1 border-b border-border/25 pb-2.5"
      >
        {filterLabels.map((entry) => {
          const active = filter === entry.key
          return (
            <button
              key={entry.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setFilter(entry.key)
                setExpandedIdx(null)
              }}
              className={cn(
                "inline-flex min-h-11 items-center rounded-md px-2.5 font-dotmatrix text-[0.65rem] uppercase outline-none transition-[background-color,color,transform] duration-150 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.97] motion-reduce:transition-none sm:min-h-7",
                active
                  ? "bg-foreground text-background"
                  : "bg-muted/35 text-muted-foreground hover:text-foreground",
              )}
            >
              {entry.label}
            </button>
          )
        })}
      </div>

      <p aria-live="polite" className="sr-only">
        {visible.length} events shown
      </p>

      {visible.length === 0 ? (
        <p className="s02-pop-in py-4 text-center text-xs text-muted-foreground">
          {labels?.empty ?? "No matching events in this filter."}
        </p>
      ) : (
        <ol key={filter} className="s02-list-in relative grid gap-1">
          {visible.map((event, idx) => {
            const kind = event.kind ?? "step"
            const actor = event.actor ?? "Agent"
            const lane = actorLaneMap.get(actor) ?? 0
            const prevLane = idx > 0 ? (actorLaneMap.get(visible[idx - 1].actor ?? "Agent") ?? 0) : lane
            const isOpen = expandedIdx === idx
            const dotCls = LANE_DOT[lane % LANE_DOT.length]
            const strokeVar = LANE_STROKE[lane % LANE_STROKE.length]
            const tone = resolveAgentTone(actor)
            const detailId = `${idPrefix}-detail-${idx}`

            return (
              <li
                key={`${event.time}-${actor}-${idx}`}
                data-kind={kind}
                className={cn(
                  "group relative flex items-stretch gap-3 rounded-lg px-2 py-2 transition-colors duration-200 ease-[var(--ease-snappy)]",
                  kind === "question"
                    ? "bg-rx-amber/[0.06] ring-1 ring-rx-amber/25"
                    : "hover:bg-muted/30 focus-within:bg-muted/30",
                )}
              >
                {/* Left branching git/metro gutter */}
                <div aria-hidden className="relative w-10 shrink-0">
                  <svg viewBox="0 0 40 44" className="h-full w-full overflow-visible">
                    <line
                      x1="8"
                      y1="-10"
                      x2="8"
                      y2="54"
                      stroke="var(--rx-sky)"
                      strokeOpacity="0.45"
                      strokeWidth="1.5"
                    />
                    {lane > 0 ? (
                      <path
                        d={`M ${prevLane === 0 ? 8 : 8 + prevLane * 12} 0 C 8 10, ${8 + lane * 12} 10, ${8 + lane * 12} 22 L ${8 + lane * 12} 54`}
                        fill="none"
                        stroke={strokeVar}
                        strokeOpacity="0.75"
                        strokeWidth="1.5"
                      />
                    ) : null}
                  </svg>
                  <span
                    className={cn(
                      "absolute top-3.5 size-2 -translate-x-1/2 rounded-full transition-[background-color,transform] duration-200 ease-[var(--ease-snappy)]",
                      dotCls,
                    )}
                    style={{ left: `${8 + lane * 12}px` }}
                  />
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <AgentMark name={actor} tone={tone} size="sm" />
                      <span className="text-xs text-foreground">{actor}</span>
                      <KindBadge kind={kind} />
                    </div>
                    <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                      {event.time}
                    </span>
                  </div>

                  <p className="mt-1 text-sm leading-snug text-muted-foreground group-hover:text-foreground group-focus-within:text-foreground">
                    {event.text}
                  </p>

                  {event.detail ? (
                    <div className="mt-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={detailId}
                        onClick={() => setExpandedIdx(isOpen ? null : idx)}
                        className="inline-flex min-h-11 items-center font-dotmatrix text-[0.62rem] text-rx-sky underline decoration-rx-sky/40 underline-offset-2 outline-none transition-opacity duration-150 ease-[var(--ease-snappy)] focus-visible:ring-2 focus-visible:ring-ring/50 active:opacity-70 sm:min-h-6"
                      >
                        {isOpen ? "Hide detail" : "View payload"}
                      </button>
                      <div
                        id={detailId}
                        data-state={isOpen ? "open" : "closed"}
                        inert={!isOpen}
                        aria-hidden={!isOpen}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none",
                          isOpen ? "opacity-100 [grid-template-rows:1fr]" : "opacity-0 [grid-template-rows:0fr]",
                        )}
                      >
                        <div className="overflow-hidden">
                          <pre className="mt-1.5 overflow-x-auto overscroll-contain rounded-md border border-border/25 bg-background/70 p-2 font-dotmatrix text-[0.68rem] text-muted-foreground">
                            {event.detail}
                          </pre>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              </li>
            )
          })}
        </ol>
      )}
    </AgentSurface>
  )
}

export { AgentActivityLog }
export type { AgentActivityEvent, AgentActivityKind, AgentActivityLogLabels }
