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
          {activeCount} ACTIVE / {members.length}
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
                  "rounded px-2 py-0.5 font-dotmatrix text-[0.6rem] uppercase transition-colors duration-150 ease-[var(--ease-snappy)] outline-none focus-visible:ring-3 focus-visible:ring-ring/50",
                  selected
                    ? "bg-card text-foreground shadow-[var(--shadow-surface)]"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {tab.label}
              </button>
            )
          })}
        </div>
      ) : null}

      {visible.length > 0 ? (
        <ul className="grid gap-1" aria-label={`${title} roster`}>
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
        <p className="rounded-lg border border-dashed border-border/35 px-3 py-3 font-dotmatrix text-[0.68rem] text-muted-foreground">
          NO MEMBERS MATCH THIS FILTER
        </p>
      )}
    </section>
  )
}

export { SwarmView }
