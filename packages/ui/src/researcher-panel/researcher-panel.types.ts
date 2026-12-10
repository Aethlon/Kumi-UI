export type ResearcherSourceStatus = "pending" | "running" | "done" | "failed"

export type ResearcherConfidence = "high" | "medium" | "low"

export interface ResearcherSource {
  id: string
  title: string
  /** Human-readable origin (for example a publication or site name). */
  source: string
  /** Dotmatrix domain or locator (for example "docs.example.com"). */
  domain?: string
  /** Short finding excerpt extracted from the source. */
  excerpt?: string
  status: ResearcherSourceStatus
  confidence: ResearcherConfidence
}

export interface ResearcherPanelProps {
  title?: string
  subtitle?: string
  sources: ResearcherSource[]
  /** When provided, each source row gets an advance button. */
  onAdvanceSource?: (id: string) => void
  className?: string
}
