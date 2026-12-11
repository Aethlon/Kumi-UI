import * as React from "react"
import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { agentFleetItemVariants, type AgentFleetItemVariantProps } from "./agent-fleet-item.variants"
import type { AgentFleetItemProps } from "./agent-fleet-item.types"

function clampLoad(load: number) {
  return Math.min(100, Math.max(0, Math.round(load)))
}

function AgentFleetItem({
  agent,
  selected = false,
  onSelect,
  className,
  variant,
  size,
  ...props
}: AgentFleetItemProps & AgentFleetItemVariantProps) {
  const clickable = Boolean(onSelect)
  const load = agent.load === undefined ? undefined : clampLoad(agent.load)
  const meta = [agent.host, agent.version, agent.uptime].filter(Boolean).join(" · ")

  // Load meters fill once on mount (300ms eased tween). Reduced motion keeps
  // the same end state because the global guard collapses the transition.
  const [mounted, setMounted] = React.useState(false)
  React.useEffect(() => setMounted(true), [])
  const shownLoad = mounted ? load : 0

  const classes = cn(
    agentFleetItemVariants({ variant, size, selected }),
    "group",
    clickable &&
      "cursor-pointer active:scale-[0.99] max-sm:min-h-11 focus-visible:ring-3 focus-visible:ring-ring/50",
    className,
  )

  const inner = (
    <>
      <div className="flex min-w-0 flex-1 items-center gap-2.5">
        <AgentMark name={agent.name} active={agent.status === "running"} size="sm" />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span className="truncate text-sm font-normal text-foreground">{agent.name}</span>
            {agent.role ? <span className="truncate text-xs text-muted-foreground">{agent.role}</span> : null}
          </div>
          {meta ? (
            <p className="mt-0.5 truncate font-dotmatrix text-[0.68rem] text-muted-foreground tabular-nums">{meta}</p>
          ) : null}
          {load !== undefined ? (
            <div className="mt-1.5 flex items-center gap-2">
              <span
                role="meter"
                aria-label={`${agent.name} load`}
                aria-valuenow={load}
                aria-valuemin={0}
                aria-valuemax={100}
                data-slot="agent-fleet-load-meter"
                className="h-1 w-20 overflow-hidden rounded-full bg-muted"
              >
                <span
                  data-slot="agent-fleet-load-fill"
                  className={cn(
                    "block h-full rounded-full transition-[width] duration-300 ease-[var(--ease-smooth)]",
                    load >= 85 ? "bg-rx-rose" : load >= 60 ? "bg-rx-amber" : "bg-rx-emerald",
                  )}
                  style={{ width: `${shownLoad}%` }}
                />
              </span>
              <span
                key={load}
                className="s02-pop-in font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums"
              >
                {load}%
              </span>
            </div>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {agent.status ? <AgentStatusPill status={agent.status} /> : null}
        {clickable ? (
          <ArrowRight
            size={12}
            weight="light"
            aria-hidden="true"
            className={cn(
              "text-muted-foreground transition-opacity duration-150 ease-[var(--ease-snappy)]",
              selected ? "opacity-100" : "opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100",
            )}
          />
        ) : null}
      </div>
    </>
  )

  return (
    <li data-slot="agent-fleet-item" data-selected={selected || undefined} {...props}>
      {clickable ? (
        <button
          type="button"
          aria-pressed={selected}
          onClick={() => onSelect?.(agent)}
          className={classes}
        >
          {inner}
        </button>
      ) : (
        <div className={classes}>{inner}</div>
      )}
    </li>
  )
}

export { AgentFleetItem }
