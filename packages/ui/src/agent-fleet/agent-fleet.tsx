import * as React from "react"

import { Avatar, AvatarFallback } from "../avatar/avatar"
import { Separator } from "../separator/separator"
import { StatusIndicator, type Status } from "../status-indicator/status-indicator"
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
  subagents?: number
  cost?: string
  duration?: string
  /** Tree summary shown when the card is expanded. */
  steps?: AgentFleetStep[]
}

function initials(name: string) {
  return name
    .split(/[\s\-_]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("")
}

function summaryLine(agent: AgentFleetAgent) {
  const parts: string[] = []
  if (agent.cost) parts.push(agent.cost)
  if (agent.duration) parts.push(agent.duration)
  if (agent.subagents !== undefined) {
    parts.push(`${agent.subagents} SUB${agent.subagents === 1 ? "" : "S"}`)
  }
  return parts.join(" · ")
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
  const totalSubagents = agents.reduce((sum, agent) => sum + (agent.subagents ?? 0), 0)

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
    <div data-slot="agent-fleet" className={cn("flex w-full flex-col gap-3", className)}>
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-micro">{title}</p>
        <p className="font-dotmatrix text-xs text-muted-foreground">
          {agents.length} AGENTS · {totalSubagents} SUBAGENTS
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:overflow-x-auto sm:pb-2">
        {agents.map((agent, index) => {
          const isSelected = index === selected
          const panelId = `fleet-summary-${index}`
          const steps: AgentFleetStep[] =
            agent.steps ??
            (agent.subagents
              ? Array.from({ length: Math.max(agent.subagents, 0) }, (_, i) => ({
                  label: `Subagent ${String(i + 1).padStart(2, "0")}`,
                  status: agent.status,
                }))
              : [{ label: "Runs solo — no subagents", status: agent.status }])
          const meta = summaryLine(agent)
          return (
            <div
              key={`${agent.name}-${index}`}
              className={cn(
                "w-full transition-[flex,min-width] duration-[var(--duration-layout)] ease-[var(--ease-smooth)] motion-reduce:transition-none sm:min-w-44",
                isSelected ? "sm:flex-[2_1_0%] sm:min-w-[264px]" : "sm:flex-[1_1_0%] sm:min-w-[176px]",
              )}
            >
              <button
                type="button"
                aria-pressed={isSelected}
                aria-expanded={isSelected}
                aria-controls={isSelected ? panelId : undefined}
                aria-label={`${agent.name}, ${agent.role}${isSelected ? ", expanded" : ""}`}
                onClick={() => toggle(index)}
                className={cn(
                  "h-full w-full rounded-xl bg-card p-3.5 text-left shadow-[var(--shadow-card)] transition-[background-color,transform,box-shadow] duration-200 ease-[var(--ease-snappy)] outline-none hover:-translate-y-0.5 focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.99]",
                  isSelected && "shadow-[var(--shadow-modal),0_0_0_1px_color-mix(in_srgb,var(--foreground)_18%,transparent)]",
                )}
              >
                <span className="flex items-start gap-2.5">
                  <Avatar
                    className={cn(
                      "size-9 shrink-0",
                      isSelected && "ring-1 ring-foreground/30",
                    )}
                  >
                    <AvatarFallback
                      className={cn(
                        "font-dotmatrix text-xs transition-colors duration-200",
                        isSelected && "bg-foreground text-background",
                      )}
                    >
                      {initials(agent.name)}
                    </AvatarFallback>
                  </Avatar>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-normal text-foreground">
                      {agent.name}
                    </span>
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {agent.role}
                    </span>
                  </span>
                  <StatusIndicator
                    status={agent.status}
                    showLabel={false}
                    className="mt-1 shrink-0"
                  />
                </span>

                {meta ? (
                  <span className="mt-3 block font-dotmatrix text-[0.65rem] text-muted-foreground">
                    {meta}
                  </span>
                ) : null}

                {isSelected ? (
                  <span id={panelId} className="s02-pop-in mt-3 block">
                    <Separator className="mb-3" />
                    <span className="text-micro">Tree summary</span>
                    <span className="mt-2 flex flex-col gap-1.5">
                      {steps.map((step, stepIndex) => (
                        <span key={`${step.label}-${stepIndex}`} className="flex items-center gap-2">
                          {step.status ? (
                            <StatusIndicator
                              status={step.status}
                              showLabel={false}
                              className="shrink-0 [&>span:first-child]:size-1.5"
                            />
                          ) : (
                            <span
                              aria-hidden
                              className="size-1.5 shrink-0 rounded-full bg-muted-foreground/40"
                            />
                          )}
                          <span className="min-w-0 flex-1 truncate text-xs font-normal text-foreground">
                            {step.label}
                          </span>
                          {step.detail ? (
                            <span className="shrink-0 font-dotmatrix text-[0.65rem] text-muted-foreground">
                              {step.detail}
                            </span>
                          ) : null}
                        </span>
                      ))}
                    </span>
                  </span>
                ) : null}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export { AgentFleet }
export type { AgentFleetAgent, AgentFleetStep }
