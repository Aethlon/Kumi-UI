import type * as React from "react"

export interface ExportMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  /** Short telemetry hint shown at the right edge, e.g. "CSV". */
  meta?: string
  disabled?: boolean
}

export interface ExportMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Export formats. Defaults to CSV / JSON / PDF / Image. */
  items?: ExportMenuItem[]
  triggerLabel?: string
  ariaLabel?: string
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: ExportMenuItem) => void
}
