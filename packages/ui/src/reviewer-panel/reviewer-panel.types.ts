export type ReviewerVerdict = "pending" | "approve" | "request-changes" | "comment"

export interface ReviewerReview {
  id: string
  title: string
  /** Change author name; drives the AgentMark sigil. */
  author: string
  verdict: ReviewerVerdict
  /** Short review note, shown as secondary copy. */
  summary?: string
}

export interface ReviewerPanelProps {
  title?: string
  subtitle?: string
  reviews: ReviewerReview[]
  /** When provided, each review row gets an advance button. */
  onAdvanceReview?: (id: string) => void
  className?: string
}
