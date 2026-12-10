import { ArrowRight } from "@phosphor-icons/react"

import { cn } from "@kumi/utils"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { agentRosterItemVariants, type AgentRosterItemVariantProps } from "./agent-roster-item.variants"
import type { AgentRosterItemProps } from "./agent-roster-item.types"

function AgentRosterItem({
  agent,
  selected = false,
  onSelect,
  className,
  variant,
  size,
  ...props
}: AgentRosterItemProps & AgentRosterItemVariantProps) {
  const clickable = Boolean(onSelect)
  const classes = cn(
    agentRosterItemVariants({ variant, size, selected }),
    clickable && "cursor-pointer focus-visible:ring-3 focus-visible:ring-ring/50",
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
          {agent.task ? (
            <p className="mt-0.5 truncate font-dotmatrix text-[0.68rem] text-muted-foreground">{agent.task}</p>
          ) : null}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {agent.model ? (
          <span className="hidden font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums sm:inline">
            {agent.model}
          </span>
        ) : null}
        {agent.status ? <AgentStatusPill status={agent.status} /> : null}
        {clickable ? (
          <ArrowRight
            size={12}
            weight="light"
            aria-hidden="true"
            className={cn(
              "text-muted-foreground transition-opacity duration-150 ease-[var(--ease-snappy)]",
              selected ? "opacity-100" : "opacity-0",
            )}
          />
        ) : null}
      </div>
    </>
  )

  return (
    <li data-slot="agent-roster-item" {...props}>
      {clickable ? (
        <button
          type="button"
          aria-pressed={selected}
          aria-selected={selected}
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

export { AgentRosterItem }
