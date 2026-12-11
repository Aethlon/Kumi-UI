import * as React from "react"

import { cn } from "@kumi/utils"

import { Button } from "../button/button"
import { EntityCard } from "../entity-card/entity-card"
import type { Entity, EntityType } from "../entity-card/entity-card.types"
import type { EntityFilter, EntityListProps } from "./entity-list.types"
import { entityListVariants, type EntityListVariantProps } from "./entity-list.variants"

const FILTER_LABELS: Record<EntityFilter, string> = {
  all: "All",
  person: "People",
  organization: "Orgs",
  place: "Places",
  product: "Products",
  event: "Events",
  concept: "Concepts",
  other: "Other",
}

/*
 * EntityList — extracted entities ranked by mentions, filtered by kind
 * with chips. Filter and selection can be controlled or left internal.
 */
function EntityList({
  entities,
  title = "Entities",
  filter,
  defaultFilter = "all",
  onFilterChange,
  selectedId,
  defaultSelectedId = null,
  onSelect,
  emptyLabel = "No entities match this filter.",
  variant,
  size,
  className,
  ...props
}: EntityListProps & EntityListVariantProps) {
  const [internalFilter, setInternalFilter] = React.useState<EntityFilter>(defaultFilter)
  const [internalSelected, setInternalSelected] = React.useState<string | null>(defaultSelectedId)
  const activeFilter = filter !== undefined ? filter : internalFilter
  const activeSelected = selectedId !== undefined ? selectedId : internalSelected

  const presentTypes = React.useMemo(() => {
    const seen = new Set<EntityType>()
    for (const entity of entities) seen.add(entity.type)
    return [...seen]
  }, [entities])

  const visible = React.useMemo(() => {
    const filtered =
      activeFilter === "all"
        ? entities
        : entities.filter((entity) => entity.type === activeFilter)
    return [...filtered].sort((a, b) => b.mentions - a.mentions)
  }, [entities, activeFilter])

  function pickFilter(next: EntityFilter) {
    if (filter === undefined) setInternalFilter(next)
    onFilterChange?.(next)
  }

  function pickEntity(entity: Entity) {
    if (selectedId === undefined) setInternalSelected(entity.id)
    onSelect?.(entity)
  }

  return (
    <div
      data-slot="entity-list"
      className={cn(entityListVariants({ variant, size }), className)}
      {...props}
    >
      <div className="flex items-baseline justify-between gap-3">
        <p className="text-sm font-normal text-foreground">{title}</p>
        <p aria-live="polite" className="font-dotmatrix text-xs text-muted-foreground tabular-nums">
          {visible.length} OF {entities.length} ENTITIES
        </p>
      </div>

      {presentTypes.length > 1 ? (
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by kind">
          {(["all", ...presentTypes] as EntityFilter[]).map((option) => (
            <Button
              key={option}
              type="button"
              size="sm"
              variant={activeFilter === option ? "secondary" : "ghost"}
              aria-pressed={activeFilter === option}
              onClick={() => pickFilter(option)}
              className="min-h-11"
            >
              {FILTER_LABELS[option]}
            </Button>
          ))}
        </div>
      ) : null}

      {visible.length === 0 ? (
        <p className="py-2 text-sm font-normal text-muted-foreground">{emptyLabel}</p>
      ) : (
        <div key={activeFilter} className="s02-list-in grid gap-2">
          {visible.map((entity) => (
            <EntityCard
              key={entity.id}
              entity={entity}
              size="sm"
              selected={entity.id === activeSelected}
              onSelect={pickEntity}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export { EntityList }
