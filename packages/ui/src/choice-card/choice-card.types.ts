import type * as React from "react"

export interface ChoiceCardProps {
  id?: string
  name: string
  value: string
  title: string
  description?: string
  meta?: string
  icon?: React.ReactNode
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (checked: boolean, value: string) => void
  disabled?: boolean
  className?: string
}
