import type * as React from "react"

export type VariantCardTone = "brand" | "sky" | "emerald" | "amber" | "violet" | "muted"

export interface VariantCardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Variant name, e.g. "Variant B". */
  name: string
  /** Short slot letter or glyph shown in the leading tile. */
  slot?: string
  description?: string
  /** Traffic weight 0-100. Controlled when `onWeightChange` is handled by the parent. */
  weight?: number
  /** Initial weight for uncontrolled use. */
  defaultWeight?: number
  /** Primary metric label/value shown in dotmatrix, e.g. metric="Conversion" metricValue="4.8%". */
  metric?: string
  metricValue?: string
  tone?: VariantCardTone
  selected?: boolean
  disabled?: boolean
  onSelect?: (selected: boolean) => void
  onWeightChange?: (weight: number) => void
}
