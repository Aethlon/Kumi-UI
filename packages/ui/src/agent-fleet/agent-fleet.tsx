import * as React from "react"
import { ArrowRightIcon as ArrowRight, ChevronDownIcon as CaretDown } from "@kumi/icons"
import { useReducedMotion } from "motion/react"

import {
  AgentMark,
  AgentStatusPill,
  AgentSurface,
  AgentSurfaceHeader,
  type AgentPillStatus,
} from "../agent-ui"
import { LatticeLoader } from "../lattice-loader/lattice-loader"
import { Presence } from "../presence/presence"
import { type Status } from "../status-indicator/status-indicator"
import { cn } from "@kumi/utils"

interface AgentFleetStep {
  label: string
  detail?: string
  status?: Status
}

interface AgentFleetAgent {
  name: string
  role: string
  status: Status
  model?: string
  subagents?: number
  cost?: string
  duration?: string
  steps?: AgentFleetStep[]
}

function toPillStatus(status: Status): AgentPillStatus {
  if (status === "running" || status === "busy" || status === "online") return "running"
  if (status === "complete") return "done"
  if (status === "error" || status === "offline") return "failed"
  if (status === "paused") return "waiting"
  return "idle"
}

/* A lead's branch cards: declared steps, or one card per subagent, or a solo
   note. Shared by the live branch and the held one during the retract beat. */
function stepsFor(agent: AgentFleetAgent): AgentFleetStep[] {
  if (agent.steps) return agent.steps
  if (agent.subagents) {
    return Array.from({ length: Math.max(agent.subagents, 0) }, (_, i) => ({
      label: `Subagent ${String(i + 1).padStart(2, "0")}`,
      status: agent.status,
    }))
  }
  return [{ label: "Runs solo — no subagents", status: agent.status }]
}

function AgentFleet({
  agents,
  title = "Fleet",
  defaultSelected = 0,
  selected: selectedProp,
  onSelect,
  className,
}: {
  agents: AgentFleetAgent[]
  title?: string
  defaultSelected?: number
  /** Controlled selection (the expanded lead). Falls back to internal state. */
  selected?: number
  onSelect?: (agent: AgentFleetAgent | null, index: number) => void
  className?: string
}) {
  const reducedMotion = useReducedMotion()
  const [internalSelected, setInternalSelected] =
    React.useState(defaultSelected)
  const [retracting, setRetracting] = React.useState(false)
  /* The branch content survives the selection by one retract beat so lines
     can retract before the cards fold away. */
  const [held, setHeld] = React.useState<{ agent: AgentFleetAgent; steps: AgentFleetStep[] } | null>(null)
  const [drawn, setDrawn] = React.useState(false)
  const [paths, setPaths] = React.useState<string[]>([])
  const gridRef = React.useRef<HTMLDivElement>(null)
  const agentRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const stepRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const retractTimer = React.useRef<number | null>(null)

  const selected = selectedProp ?? internalSelected
  const activeIndex = selected >= 0 && selected < agents.length ? selected : -1
  const activeAgent = activeIndex >= 0 ? agents[activeIndex] : undefined

  const activeSteps: AgentFleetStep[] = activeAgent ? stepsFor(activeAgent) : []
  const stepCount = activeSteps.length
  const branchAgent = activeAgent ?? (retracting ? held?.agent : undefined)
  const branchSteps = activeAgent ? activeSteps : retracting ? (held?.steps ?? []) : []
  /* The branch column (and its connectors) outlives the selection by one
     retract beat, so lines can retract before the cards fold away. */
  const branching = Boolean(activeAgent) || retracting

  const totalSubagents = agents.reduce((sum, a) => sum + (a.subagents ?? 0), 0)
  const runningCount = agents.filter((a) => a.status === "running" || a.status === "busy").length
  const pausedCount = agents.filter((a) => a.status === "paused").length
  const totalCost = agents.reduce((sum, a) => {
    const val = a.cost ? Number.parseFloat(a.cost.replace(/[^0-9.]/g, "")) : 0
    return sum + (Number.isFinite(val) ? val : 0)
  }, 0)

  /* Measure real card edges: each curve leaves the selected agent card's
     right-edge center and lands on a step card's left-edge center. */
  const measure = React.useCallback(() => {
    const grid = gridRef.current
    if (!grid || activeIndex < 0) return
    const source = agentRefs.current[activeIndex]
    if (!source) return
    const gridRect = grid.getBoundingClientRect()
    const sourceRect = source.getBoundingClientRect()
    /* jsdom and hidden layouts report zero boxes: nothing to connect yet. */
    if (!sourceRect.width) return
    const startX = sourceRect.right - gridRect.left
    const startY = sourceRect.top + sourceRect.height / 2 - gridRect.top
    const next: string[] = []
    for (let index = 0; index < stepCount; index += 1) {
      const target = stepRefs.current[index]
      if (!target) continue
      const targetRect = target.getBoundingClientRect()
      if (!targetRect.width) continue
      const endX = targetRect.left - gridRect.left
      const endY = targetRect.top + targetRect.height / 2 - gridRect.top
      const reach = Math.max(28, endX - startX)
      next.push(
        `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${(startX + reach * 0.45).toFixed(1)} ${startY.toFixed(1)}, ${(endX - reach * 0.45).toFixed(1)} ${endY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`,
      )
    }
    setPaths(next)
  }, [activeIndex, stepCount])

  React.useLayoutEffect(() => {
    measure()
    const grid = gridRef.current
    if (!grid || typeof ResizeObserver === "undefined") return
    const observer = new ResizeObserver(() => measure())
    observer.observe(grid)
    return () => observer.disconnect()
  }, [measure])

  /* Cards stage in first (35ms apart), then each connector draws itself. */
  React.useEffect(() => {
    if (stepCount === 0) return
    if (reducedMotion) {
      setDrawn(true)
      return
    }
    setDrawn(false)
    const timer = window.setTimeout(() => setDrawn(true), 120 + stepCount * 35)
    return () => window.clearTimeout(timer)
  }, [activeIndex, stepCount, reducedMotion])

  React.useEffect(
    () => () => {
      if (retractTimer.current !== null) window.clearTimeout(retractTimer.current)
    },
    [],
  )

  function toggle(index: number) {
    const next = index === selected ? -1 : index
    if (retractTimer.current !== null) {
      window.clearTimeout(retractTimer.current)
      retractTimer.current = null
    }
    if (next === -1) {
      /* Keep the branch and its connectors mounted for the reverse beat:
         lines retract first, then the cards fold away. */
      setHeld(activeAgent ? { agent: activeAgent, steps: activeSteps } : null)
      setRetracting(true)
      retractTimer.current = window.setTimeout(
        () => {
          setRetracting(false)
          setHeld(null)
          setPaths([])
          retractTimer.current = null
        },
        reducedMotion ? 0 : 240,
      )
    } else {
      setHeld(null)
      setRetracting(false)
    }
    if (selectedProp === undefined) setInternalSelected(next)
    onSelect?.(next === -1 ? null : agents[next], index)
  }

  return (
    <AgentSurface data-slot="agent-fleet" aria-label={title} className={cn("max-w-4xl", className)}>
      <AgentSurfaceHeader
        icon={<LatticeLoader grid={3} size="sm" tone="sky" paused={runningCount === 0} />}
        title={title}
        right={
          <div className="flex flex-wrap items-center gap-3 font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
            <span key={`agents-${agents.length}-${totalSubagents}`} className="s02-pop-in">
              <strong className="font-normal text-foreground">{agents.length}</strong> agents /{" "}
              {totalSubagents} subagents
            </span>
            {runningCount > 0 ? (
              <span key={`running-${runningCount}`} className="s02-pop-in text-rx-sky">
                {runningCount} running
              </span>
            ) : null}
            {pausedCount > 0 ? (
              <span key={`paused-${pausedCount}`} className="s02-pop-in text-rx-amber">
                {pausedCount} needs you
              </span>
            ) : null}
            {totalCost > 0 ? (
              <span key={`cost-${totalCost.toFixed(2)}`} className="s02-pop-in text-foreground">
                ${totalCost.toFixed(2)}
              </span>
            ) : null}
          </div>
        }
      />

      <div
        ref={gridRef}
        className={cn(
          "relative grid items-start gap-3",
          branching
            ? "lg:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)]"
            : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {/* Connector layer: spans the grid, clipped to it, under the cards.
            One cubic per lead → step pair, from real edge to real edge. */}
        <svg
          aria-hidden
          className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
        >
          {paths.map((path, index) => (
            <path
              key={index}
              d={path}
              pathLength={1}
              fill="none"
              stroke="var(--rx-sky)"
              strokeOpacity="0.65"
              strokeWidth="1.5"
              strokeDasharray="1"
              strokeDashoffset={retracting ? 1 : drawn ? 0 : 1}
              style={{
                transition: `stroke-dashoffset ${retracting ? 200 : 240}ms var(--ease-smooth) ${
                  retracting ? (paths.length - 1 - index) * 25 : index * 40
                }ms`,
              }}
              className="motion-reduce:transition-none"
            />
          ))}
        </svg>

        {/* Lead agent stack */}
        <div className="relative z-10 grid gap-2">
          {agents.map((agent, index) => {
            const isSelected = index === activeIndex
            const isRunning = agent.status === "running" || agent.status === "busy"
            return (
              <div
                key={`${agent.name}-${index}`}
                ref={(node) => {
                  agentRefs.current[index] = node
                }}
                className="relative flex items-center"
              >
                <div
                  className={cn(
                    "w-full rounded-xl border transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                    isSelected
                      ? "border-rx-sky/50 bg-rx-sky/[0.04]"
                      : "border-border/30 bg-muted/25 hover:border-border/60 hover:bg-muted/45",
                  )}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    aria-expanded={isSelected}
                    aria-controls="fleet-summary"
                    aria-label={`${agent.name}, ${agent.role}${isSelected ? ", expanded" : ""}`}
                    onClick={() => toggle(index)}
                    className="w-full rounded-t-xl p-3 pb-2 text-left outline-none transition-transform duration-200 ease-[var(--ease-snappy)] active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:min-h-11 motion-reduce:transition-none"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <AgentMark name={agent.name} active={isRunning} size="sm" />
                        <div className="min-w-0">
                          <p className="truncate text-sm text-foreground">{agent.name}</p>
                          <p className="truncate font-dotmatrix text-[0.62rem] text-muted-foreground">
                            {agent.model ?? agent.role}
                          </p>
                        </div>
                      </div>
                      <span key={agent.status} className="s02-pop-in motion-reduce:animate-none">
                        <AgentStatusPill status={toPillStatus(agent.status)} />
                      </span>
                    </div>

                    <p className="mt-2 truncate text-xs text-muted-foreground">{agent.role}</p>
                  </button>

                  <div className="flex items-center justify-between gap-2 px-3 pt-1.5 pb-2.5 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                    <button
                      type="button"
                      aria-expanded={isSelected}
                      aria-controls="fleet-summary"
                      aria-label={`${isSelected ? "Collapse" : "Expand"} ${agent.subagents ?? 0} subagents`}
                      onClick={() => toggle(index)}
                      className="inline-flex min-h-11 items-center gap-1 rounded-md px-1 -mx-1 text-muted-foreground outline-none transition-[color,background-color] duration-150 ease-[var(--ease-snappy)] hover:bg-muted hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 sm:min-h-6 motion-reduce:transition-none"
                    >
                      <span>
                        {agent.subagents ?? 0} subagent{agent.subagents === 1 ? "" : "s"}
                      </span>
                      <CaretDown
                        size={10}
                        weight="light"
                        aria-hidden
                        className={cn(
                          "transition-transform duration-200 ease-[var(--ease-snappy)] motion-reduce:transition-none",
                          isSelected && "rotate-180",
                        )}
                      />
                    </button>
                    <span className="truncate">
                      {[agent.cost, agent.duration].filter(Boolean).join(" · ") || "active"}
                    </span>
                  </div>
                </div>

                {isSelected && activeAgent ? (
                  <span
                    aria-hidden
                    className="s02-pop-in -mr-1.5 hidden size-2.5 shrink-0 rounded-full border-2 border-rx-sky bg-background lg:block motion-reduce:animate-none"
                  />
                ) : null}
              </div>
            )
          })}
        </div>

        {/* Connector column spacer (the curves themselves live in the layer
            above); keeps the two card columns apart on desktop. */}
        {branching ? <div aria-hidden className="hidden lg:block" /> : null}

        {/* Active lead's expanded sub-agent branch cards. Presence stages the
            exit before unmount; the inner list re-staggers per selection. */}
        <Presence present={Boolean(branchAgent)} duration={250} exitDuration={180}>
          <div
            id="fleet-summary"
            data-slot="agent-fleet-branches"
            className="relative z-10 grid gap-2"
          >
            <div className="flex items-center justify-between px-1 lg:hidden">
              <span className="text-micro">{branchAgent?.name ?? "Agent"} branches</span>
              <ArrowRight size={12} weight="light" className="text-rx-sky" aria-hidden />
            </div>

            <div key={branchAgent?.name ?? "none"} className="grid gap-2">
              {branchSteps.map((step, stepIndex) => {
                const stepStatus = step.status ?? branchAgent?.status ?? "idle"
                return (
                  <div
                    key={`${step.label}-${stepIndex}`}
                    ref={(node) => {
                      stepRefs.current[stepIndex] = node
                    }}
                    style={{ animationDelay: `${stepIndex * 35}ms` }}
                    className={cn(
                      "s02-list-in flex flex-col gap-1.5 rounded-xl border border-border/30 bg-muted/30 p-3 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)] motion-reduce:animate-none",
                      stepStatus === "paused" && "border-rx-amber/35 bg-rx-amber/[0.04]",
                      stepStatus === "complete" && "border-rx-emerald/25",
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <AgentMark
                          name={step.label}
                          active={stepStatus === "running" || stepStatus === "busy"}
                          size="sm"
                        />
                        <span className="truncate text-sm text-foreground">{step.label}</span>
                      </div>
                      <span key={stepStatus} className="s02-pop-in motion-reduce:animate-none">
                        <AgentStatusPill status={toPillStatus(stepStatus)} />
                      </span>
                    </div>
                    {step.detail ? (
                      <p className="font-dotmatrix text-[0.65rem] text-muted-foreground">
                        {step.detail}
                      </p>
                    ) : null}
                  </div>
                )
              })}
            </div>
          </div>
        </Presence>
      </div>
    </AgentSurface>
  )
}

export { AgentFleet }
export type { AgentFleetAgent, AgentFleetStep }
