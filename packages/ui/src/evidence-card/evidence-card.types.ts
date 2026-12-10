import type * as React from "react"

export type EvidenceKind = "document" | "web" | "dataset" | "observation" | "quote"

export interface EvidenceSource {
  label: string
  host?: string
  url?: string
}

export interface EvidenceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string
  source: EvidenceSource
  excerpt?: string
  /** Confidence as a whole-number percentage, 0–100. */
  confidence: number
  kind?: EvidenceKind
  defaultVerified?: boolean
  onVerifiedChange?: (verified: boolean) => void
}
