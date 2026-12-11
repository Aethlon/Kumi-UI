import { ArrowRightIcon as ArrowRight } from "@kumi/icons"

import { cn } from "@kumi/utils"

import { AgentMark, AgentStatusPill } from "../agent-ui"
import { swarmGridVariants, type SwarmGridVariantProps } from "./swarm-grid.variants"
import type { SwarmGridProps } from "./swarm-grid.types"

const DEFAULT_AGENTS = [
  { name: "Researcher", role: "Web research", task: "Scanning sources for the launch brief.", status: "running" as const, metric: "12 STEPS · $0.42" },
  { name: "Scribe", role: "Drafting", task: "Drafting section three for review.", status: "paused" as const, metric: "4 STEPS · $0.18" },
  { name: "Scout", role: "Monitoring", task: "Watching issue 482 for changes.", status: "waiting" as const, metric: "WATCHING" },
  { name: "Archivist", role: "Indexing", task: "Index complete. Awaiting dispatch.", status: "done" as const, metric: "40 STEPS · $1.10" },
]

function SwarmGrid({
  agents = DEFAULT_AGENTS,
  selectedName,
  onSelect,
  label = "Swarm grid",
  className,
  variant,
  size,
  ...props
}: SwarmGridProps & SwarmGridVariantProps) {
  if (agents.length === 0) {
    return (
      <div
        data-slot="swarm-grid"
        className="s02-pop-in w-full rounded-2xl border border-dashed border-border/35 bg-card px-4 py-6 text-center"
      >
        <p className="font-dotmatrix text-[0.68rem] text-muted-foreground">NO AGENTS IN THIS SWARM</p>
      </div>
    )
  }

  return (
    <ul
      data-slot="swarm-grid"
      aria-label={label}
      className={cn(swarmGridVariants({ variant, size }), "s02-list-in", className)}
      {...props}
    >
      {agents.map((agent) => {
        const selected = selectedName === agent.name
        const clickable = Boolean(onSelect)
        const classes = cn(
          "group/tile flex h-full w-full flex-col gap-2 rounded-2xl border border-border/35 bg-card p-3 text-left outline-none transition-[background-color,border-color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] active:scale-[0.99] motion-reduce:transition-none",
          clickable && "cursor-pointer hover:bg-muted/40 focus-visible:ring-3 focus-visible:ring-ring/50",
          selected && "bg-muted/60 shadow-[var(--shadow-surface)] ring-1 ring-border/50",
        )
        const body = (
          <>
            <div className="flex items-start justify-between gap-2">
              <AgentMark name={agent.name} size="md" active={agent.status === "running"} />
              {agent.status ? (
                <span
                  key={agent.status}
                  data-motion="status"
                  className="inline-flex [animation:s02-item-in_200ms_var(--ease-snappy)]"
                >
                  <AgentStatusPill status={agent.status} />
                </span>
              ) : null}
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-normal text-foreground">{agent.name}</p>
              {agent.role ? <p className="truncate text-xs text-muted-foreground">{agent.role}</p> : null}
            </div>
            {agent.task ? <p className="line-clamp-2 text-xs font-normal text-muted-foreground">{agent.task}</p> : null}
            <div className="mt-auto flex items-center justify-between gap-2 pt-1">
              <span className="truncate font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
                {agent.metric ?? ""}
              </span>
              {clickable ? (
                <ArrowRight
                  size={12}
                  weight="light"
                  aria-hidden="true"
                  className={cn(
                    "shrink-0 transition-[opacity,transform,color] duration-200 ease-[var(--ease-snappy)] group-hover/tile:translate-x-0.5 group-hover/tile:opacity-100 group-focus-visible/tile:translate-x-0.5 group-focus-visible/tile:opacity-100",
                    selected ? "text-brand opacity-100" : "text-muted-foreground opacity-0",
                  )}
                />
              ) : null}
            </div>
          </>
        )
        return (
          <li key={agent.name} className="min-w-0">
            {clickable ? (
              <button type="button" aria-pressed={selected} onClick={() => onSelect?.(agent)} className={classes}>
                {body}
              </button>
            ) : (
              <div className={classes}>{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

export { SwarmGrid }
