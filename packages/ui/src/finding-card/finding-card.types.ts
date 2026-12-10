import type * as React from "react"

export type FindingSeverity = "info" | "warning" | "critical"

export interface FindingCardProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  title: string
  description?: React.ReactNode
  severity?: FindingSeverity
  time?: string
  source?: string
  /** When set, the evidence action renders as a link to this href. */
  evidenceHref?: string
  evidenceLabel?: string
  /** When set (and no href), the evidence action renders as a button. */
  onEvidenceClick?: () => void
  acknowledged?: boolean
  onAcknowledge?: () => void
  children?: React.ReactNode
}
