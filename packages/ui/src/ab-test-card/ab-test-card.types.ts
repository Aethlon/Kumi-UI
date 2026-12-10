import type * as React from "react"

export interface AbTestVariant {
  id: string
  name: string
  visitors: number
  conversions: number
  /** Overrides the computed conversions/visitors rate when provided. */
  rate?: number
}

export interface AbTestCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
  /** Metric being compared, e.g. "Conversion". */
  metric?: string
  variants?: AbTestVariant[]
  /** Confidence level used for the significance note, e.g. 95. */
  confidence?: number
  /** Overrides the computed significance note. */
  significanceNote?: string
  winnerId?: string
  onPickWinner?: (variantId: string) => void
}
