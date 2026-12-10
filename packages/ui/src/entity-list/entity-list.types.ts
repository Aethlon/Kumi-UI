import type * as React from "react"

import type { Entity, EntityType } from "../entity-card/entity-card.types"

export type EntityFilter = EntityType | "all"

export interface EntityListProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  entities: Entity[]
  title?: string
  filter?: EntityFilter
  defaultFilter?: EntityFilter
  onFilterChange?: (filter: EntityFilter) => void
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelect?: (entity: Entity) => void
  emptyLabel?: string
}

export type { Entity, EntityType }
