import type * as React from "react"

import type { AssetItem } from "../asset-card/asset-card.types"

export interface AssetGridProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect"> {
  assets: AssetItem[]
  /** Controlled selected asset ids. Omit for uncontrolled (seed with `defaultSelectedIds`). */
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  onPreview?: (asset: AssetItem) => void
  onDownload?: (asset: AssetItem) => void
  onDelete?: (asset: AssetItem) => void
  title?: string
  emptyTitle?: string
  emptyDescription?: string
}
