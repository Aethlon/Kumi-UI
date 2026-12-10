import type * as React from "react"

export interface RelationCardProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Subject entity label, rendered as the leading chip. */
  subject: string
  /** Relation label between subject and object, e.g. "built by". */
  predicate: string
  /** Object entity label, rendered as the trailing chip. */
  objectLabel: string
  /** Extraction confidence in [0, 1]. */
  confidence?: number
  /** Source document or run id, shown in the data face. */
  source?: string
  selected?: boolean
  onSelect?: (relation: { subject: string; predicate: string; objectLabel: string }) => void
}
