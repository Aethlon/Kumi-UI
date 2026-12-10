import type * as React from "react"
import type { EvidenceKind, EvidenceSource } from "../evidence-card/evidence-card.types"

export interface EvidenceListItem {
  id: string
  title: string
  source: EvidenceSource
  excerpt?: string
  confidence: number
  kind?: EvidenceKind
  defaultVerified?: boolean
}

export interface EvidenceListProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  description?: string
  items: EvidenceListItem[]
  onVerifiedChange?: (item: EvidenceListItem, verified: boolean) => void
}
