import * as React from "react"

import { cn } from "@kumi/utils"

import { AgentRosterItem } from "../agent-roster-item/agent-roster-item"
import { swarmViewVariants, type SwarmViewVariantProps } from "./swarm-view.variants"
import type { SwarmViewFilter, SwarmViewProps } from "./swarm-view.types"

const FILTERS: { id: SwarmViewFilter; label: string }[] = [
  { id: "all", label: "All" },
  { id: "active", label: "Active" },
  { id: "waiting", label: "Needs you" },
  { id: "done", label: "Done" },
]

/* Indicator hue per filter kind; the label always prints the meaning. */
const FILTER_TONE: Record<SwarmViewFilter, string> = {
  all: "bg-muted-foreground/60",
  active: "bg-rx-sky",
  waiting: "bg-rx-amber",
  done: "bg-rx-emerald",
}

const DEFAULT_MEMBERS = [
  { name: "Researcher", role: "Web research", task: "SCAN / 24 SOURCES", status: "running" as const, model: "spark-4" },
  { name: "Scribe", role: "Drafting", task: "DRAFT / SECTION 3", status: "paused" as const, model: "terra-2" },
  { name: "Scout", role: "Monitoring", task: "WATCH / ISSUE #482", status: "waiting" as const, model: "auto" },
  { name: "Archivist", role: "Indexing", task: "INDEX / COMPLETE", status: "done" as const, model: "ember-1" },
]

function matches(filter: SwarmViewFilter, status: import("../agent-ui").AgentPillStatus | undefined) {
  if (filter === "all") return true
  if (filter === "active") return status === "running"
  if (filter === "waiting") return status === "waiting"
  return status === "done"
}

function SwarmView({
  title = "Swarm",
  members = DEFAULT_MEMBERS,
  selectedName,
  filter,
  defaultFilter = "all",
  showFilter = true,
  onFilterChange,
  onSelect,
  className,
  variant,
  size,
  ...props
}: SwarmViewProps & SwarmViewVariantProps) {
  const [internalFilter, setInternalFilter] = React.useState<SwarmViewFilter>(defaultFilter)
  const activeFilter = filter ?? internalFilter
  const visible = members.filter((member) => matches(activeFilter, member.status))
  const activeCount = members.filter((m) => m.status === "running").length

  function updateFilter(next: SwarmViewFilter) {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  return (
    <section
      data-slot="swarm-view"
      aria-label={`${title} members`}
      className={cn(swarmViewVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <h3 className="text-sm font-normal text-foreground">{title}</h3>
        <span className="font-dotmatrix text-[0.65rem] text-muted-foreground tabular-nums">
          <span
            key={`${activeCount}-${members.length}`}
            data-motion="roll"
            className="inline-block [animation:s02-item-in_240ms_var(--ease-snappy)]"
          >
            {activeCount} ACTIVE / {members.length}
          </span>
        </span>
      </div>

      {showFilter ? (
        <div className="inline-flex flex-wrap gap-0.5 self-start rounded-md bg-muted/45 p-0.5" role="group" aria-label="Filter members">
          {FILTERS.map((tab) => {
            const selected = activeFilter === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={selected}
                onClick={() => updateFilter(tab.id)}
                className={cn(
                  "inline-flex min-h-11 items-center gap-1.5 rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase outline-none transition-[background-color,color,box-shadow,transform] duration-200 ease-[var(--ease-snappy)] focus-visible:ring-3 focus-visible:ring-ring/50 active:scale-[0.96] motion-reduce:transition-none sm:min-h-6",
                  selected
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  aria-hidden
                  className={cn("size-1.5 shrink-0 rounded-full", FILTER_TONE[tab.id])}
                />
                {tab.label}
              </button>
            )
          })}
        </div>
      ) : null}

      {visible.length > 0 ? (
        <ul
          key={activeFilter}
          className="s02-list-in grid gap-1"
          aria-label={`${title} roster`}
        >
          {visible.map((member) => (
            <AgentRosterItem
              key={member.name}
              agent={member}
              selected={selectedName === member.name}
              onSelect={onSelect}
            />
          ))}
        </ul>
      ) : (
        <p className="s02-pop-in rounded-lg border border-dashed border-border/35 px-3 py-3 font-dotmatrix text-[0.68rem] text-muted-foreground">
          NO MEMBERS MATCH THIS FILTER
        </p>
      )}
    </section>
  )
}

export { SwarmView }
