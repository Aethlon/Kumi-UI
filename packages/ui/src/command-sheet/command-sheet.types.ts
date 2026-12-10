import type * as React from "react"

export interface CommandSheetCommand {
  id: string
  label: string
  group?: string
  shortcut?: string
  icon?: React.ReactNode
  /** Extra search terms matched by the palette filter. */
  keywords?: string
}

export interface CommandSheetProps {
  /** Palette entries. Defaults to a small starter set. */
  commands?: CommandSheetCommand[]
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  onSelect?: (id: string, command: CommandSheetCommand) => void
  triggerLabel?: string
  placeholder?: string
  /** Sheet edge. Defaults to "bottom" (thumb-friendly, full-width at 390px). */
  side?: "top" | "right" | "bottom" | "left"
  id?: string
  className?: string
}
