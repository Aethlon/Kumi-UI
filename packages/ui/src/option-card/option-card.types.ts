import type * as React from "react"

export interface OptionCardProps {
  id?: string
  value?: string
  title: string
  description?: string
  meta?: string
  icon?: React.ReactNode
  selected?: boolean
  defaultSelected?: boolean
  onSelectedChange?: (selected: boolean, value?: string) => void
  disabled?: boolean
  className?: string
}
