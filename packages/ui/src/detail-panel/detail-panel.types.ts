import type * as React from "react"

export interface DetailPanelField {
  id: string
  label: string
  value: string
  meta?: string
}

export interface DetailPanelProps extends Omit<React.HTMLAttributes<HTMLElement>, "onCopy"> {
  title?: string
  description?: string
  status?: string
  icon?: React.ReactNode
  fields?: DetailPanelField[]
  emptyLabel?: string
  primaryActionLabel?: string
  secondaryActionLabel?: string
  onPrimary?: () => void
  onSecondary?: () => void
  onCopy?: (value: string, field: DetailPanelField) => void
}
