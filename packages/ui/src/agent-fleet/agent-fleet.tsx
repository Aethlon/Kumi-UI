import * as React from "react"
import { ArrowRight } from "@phosphor-icons/react"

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

function AgentFleet({
  agents,
  title = "Fleet",
  defaultSelected = 0,
  onSelect,
  className,
}: {
  agents: AgentFleetAgent[]
  title?: string
  defaultSelected?: number
  onSelect?: (agent: AgentFleetAgent | null, index: number) => void
  className?: string
}) {
  const [selected, setSelected] = React.useState(defaultSelected)
  const totalSubagents = agents.reduce((sum, a) => sum + (a.subagents ?? 0), 0)
  const runningCount = agents.filter((a) => a.status === "running" || a.status === "busy").length
  const pausedCount = agents.filter((a) => a.status === "paused").length
  const totalCost = agents.reduce((sum, a) => {
    const val = a.cost ? Number.parseFloat(a.cost.replace(/[^0-9.]/g, "")) : 0
    return sum + (Number.isFinite(val) ? val : 0)
  }, 0)

  const activeIndex = selected >= 0 && selected < agents.length ? selected : -1
  const activeAgent = activeIndex >= 0 ? agents[activeIndex] : undefined

  const activeSteps: AgentFleetStep[] = activeAgent
    ? (activeAgent.steps ??
      (activeAgent.subagents
        ? Array.from({ length: Math.max(activeAgent.subagents, 0) }, (_, i) => ({
            label: `Subagent ${String(i + 1).padStart(2, "0")}`,
            status: activeAgent.status,
          }))
        : [{ label: "Runs solo — no subagents", status: activeAgent.status }]))
    : []

  function toggle(index: number) {
    if (index === selected) {
      setSelected(-1)
      onSelect?.(null, index)
      return
    }
    setSelected(index)
    onSelect?.(agents[index], index)
  }

  return (
    <AgentSurface data-slot="agent-fleet" className={cn("max-w-4xl", className)}>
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
        className={cn(
          "grid items-start gap-3",
          activeAgent
            ? "lg:grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)]"
            : "grid-cols-1 sm:grid-cols-2",
        )}
      >
        {/* Lead agent stack */}
        <div className="grid gap-2">
          {agents.map((agent, index) => {
            const isSelected = index === activeIndex
            const isRunning = agent.status === "running" || agent.status === "busy"
            return (
              <div key={`${agent.name}-${index}`} className="relative flex items-center">
                <button
                  type="button"
                  aria-pressed={isSelected}
                  aria-expanded={isSelected}
                  aria-label={`${agent.name}, ${agent.role}${isSelected ? ", expanded" : ""}`}
                  onClick={() => toggle(index)}
                  className={cn(
                    "w-full rounded-xl border p-3 text-left transition-[background-color,border-color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none active:scale-[0.99] focus-visible:ring-3 focus-visible:ring-ring/50 max-sm:min-h-11",
                    isSelected
                      ? "border-rx-sky/50 bg-rx-sky/[0.04]"
                      : "border-border/30 bg-muted/25 hover:border-border/60 hover:bg-muted/45",
                  )}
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

                  <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-border/20 pt-2 font-dotmatrix text-[0.62rem] text-muted-foreground tabular-nums">
                    <span>
                      {agent.subagents ?? 0} subagent{agent.subagents === 1 ? "" : "s"}
                    </span>
                    <span>
                      {[agent.cost, agent.duration].filter(Boolean).join(" · ") || "active"}
                    </span>
                  </div>
                </button>

                {isSelected && activeAgent ? (
                  <span
                    aria-hidden
                    className="s02-pop-in hidden size-2.5 -mr-1.5 shrink-0 rounded-full border-2 border-rx-sky bg-background lg:block motion-reduce:animate-none"
                  />
                ) : null}
              </div>
            )
          })}
        </div>

        {/* SVG branching connectors (desktop split) */}
        {activeAgent ? (
          <div aria-hidden className="hidden h-full min-h-40 items-stretch justify-center lg:flex">
            <svg viewBox="0 0 36 220" preserveAspectRatio="none" className="h-full w-9">
              {activeSteps.map((_, idx) => {
                const startY = Math.min(180, Math.max(24, activeIndex * 54 + 34))
                const endY = idx * 64 + 32
                const midX = 18
                return (
                  <path
                    key={idx}
                    d={`M 0 ${startY} C ${midX} ${startY}, ${midX} ${endY}, 36 ${endY}`}
                    fill="none"
                    stroke="var(--rx-sky)"
                    strokeOpacity="0.65"
                    strokeWidth="1.5"
                    className="transition-opacity duration-200 ease-[var(--ease-snappy)]"
                  />
                )
              })}
            </svg>
          </div>
        ) : null}

        {/* Active lead's expanded sub-agent branch cards. Presence stages the
            exit before unmount; the inner list re-staggers per selection. */}
        <Presence present={Boolean(activeAgent)} duration={250} exitDuration={180}>
          <div
            id="fleet-summary"
            data-slot="agent-fleet-branches"
            className="grid gap-2"
          >
            <div className="flex items-center justify-between px-1 lg:hidden">
              <span className="text-micro">{activeAgent?.name ?? "Agent"} branches</span>
              <ArrowRight size={12} weight="light" className="text-rx-sky" aria-hidden />
            </div>

            <div key={activeIndex} className="s02-list-in grid gap-2">
              {activeSteps.map((step, stepIndex) => {
                const stepStatus = step.status ?? activeAgent?.status ?? "idle"
                return (
                  <div
                    key={`${step.label}-${stepIndex}`}
                    className={cn(
                      "flex flex-col gap-1.5 rounded-xl border border-border/30 bg-muted/30 p-3 transition-[background-color,border-color] duration-200 ease-[var(--ease-snappy)]",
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
