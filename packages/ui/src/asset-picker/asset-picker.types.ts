import type * as React from "react"

import type { AssetItem } from "../asset-card/asset-card.types"

export interface AssetPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "defaultValue" | "onSelect"> {
  assets: AssetItem[]
  selectedIds?: string[]
  defaultSelectedIds?: string[]
  onSelectionChange?: (ids: string[]) => void
  /** Fired from the footer Confirm button with the selected ids and their assets. */
  onConfirm?: (ids: string[], assets: AssetItem[]) => void
  onCancel?: () => void
  title?: string
  confirmLabel?: string
  cancelLabel?: string
  searchPlaceholder?: string
}
