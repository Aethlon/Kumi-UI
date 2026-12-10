import type * as React from "react"

export type SimilarityVerdict = "near-duplicate" | "related" | "distinct"

export interface SimilarityMeterProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Left item label. */
  leftLabel: string
  /** Right item label. */
  rightLabel: string
  /** Dotmatrix meta under the left label, e.g. `"doc_4821"`. */
  leftMeta?: string
  /** Dotmatrix meta under the right label. */
  rightMeta?: string
  /** Similarity score 0–1. Values are clamped. */
  score: number
  /** Panel heading. Defaults to "Similarity". */
  heading?: string
}
