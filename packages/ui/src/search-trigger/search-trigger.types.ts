import type * as React from "react"

export interface SearchTriggerProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children"> {
  placeholder?: string
  shortcut?: React.ReactNode
  meta?: string
  onOpen?: () => void
}
