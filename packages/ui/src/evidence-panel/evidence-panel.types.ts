import type * as React from "react"

export type EvidencePanelStance = "supports" | "contradicts" | "context"

export interface EvidencePanelItem {
  id: string
  title: string
  detail?: string
  /** 0-100 confidence in this evidence item, always printed. */
  confidence: number
  stance?: EvidencePanelStance
  source?: string
}

export type EvidencePanelStanceFilter = EvidencePanelStance | "all"

export interface EvidencePanelProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  items: EvidencePanelItem[]
  title?: string
  defaultStanceFilter?: EvidencePanelStanceFilter
  defaultSelectedId?: string
  selectedId?: string
  onSelect?: (item: EvidencePanelItem) => void
}
