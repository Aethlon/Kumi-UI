import type * as React from "react"

export type EntityType = "person" | "organization" | "place" | "product" | "event" | "concept" | "other"

export interface Entity {
  id: string
  label: string
  type: EntityType
  mentions: number
  description?: string
  /** Extraction confidence in [0, 1]. */
  confidence?: number
}

export interface EntityCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  entity: Entity
  selected?: boolean
  onSelect?: (entity: Entity) => void
}
