import type * as React from "react"

export interface TooltipCardAction {
  id: string
  label: string
  /** Button variant for this action. Defaults to "ghost" ("default" for the first action when unset). */
  variant?: "default" | "outline" | "ghost" | "destructive" | "secondary" | "link"
  icon?: React.ReactNode
  disabled?: boolean
  /** Close the card after firing. Defaults to true. */
  closeOnSelect?: boolean
}

export interface TooltipCardProps {
  title: string
  description?: string
  /** Dotmatrix telemetry line, e.g. "RELAY-0420 / ACTIVE / 62%". */
  meta?: string
  actions?: TooltipCardAction[]
  onAction?: (id: string, action: TooltipCardAction) => void
  /** Trigger element. When omitted (or not an element), a labelled fallback button renders `children`/fallbackLabel. */
  children?: React.ReactNode
  fallbackLabel?: string
  side?: "top" | "right" | "bottom" | "left"
  align?: "start" | "center" | "end"
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  className?: string
}
