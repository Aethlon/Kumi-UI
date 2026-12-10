import type * as React from "react"

export interface ShareMenuItem {
  id: string
  label: string
  icon?: React.ReactNode
  disabled?: boolean
}

export interface ShareMenuProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSelect"> {
  /** Share destinations. Defaults to Copy link / Share via email / Copy embed code. */
  items?: ShareMenuItem[]
  /** URL copied by the built-in "copy-link" item. */
  shareUrl?: string
  triggerLabel?: string
  ariaLabel?: string
  align?: "start" | "center" | "end"
  onSelect?: (id: string, item: ShareMenuItem) => void
}
