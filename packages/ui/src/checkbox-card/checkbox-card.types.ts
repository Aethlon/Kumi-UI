import type * as React from "react"

export interface CheckboxCardProps {
  id?: string
  title: string
  description?: string
  meta?: string
  icon?: React.ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean) => void
  disabled?: boolean
  className?: string
}
