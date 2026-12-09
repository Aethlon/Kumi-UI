import type * as React from "react"

export interface VariantGridCell {
  seed: number | string
  style: string
  id: string
}

export interface VariantGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect" | "defaultValue"> {
  /** Row labels (one prompt run per seed). */
  seeds?: (number | string)[]
  /** Column labels (one style preset per column). */
  styles?: string[]
  prompt?: string
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelect?: (cell: VariantGridCell) => void
}

export const DEFAULT_VARIANT_SEEDS: (number | string)[] = [42107, 90210, 137]
export const DEFAULT_VARIANT_STYLES: string[] = ["Photo", "Anime", "3D"]

export function variantCellId(seed: number | string, style: string): string {
  return `${seed}::${style}`
}
