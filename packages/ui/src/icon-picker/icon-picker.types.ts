import type * as React from "react"
import type { Icon as PhosphorIcon } from "@phosphor-icons/react"

export interface IconOption {
  value: string
  label: string
  Icon: PhosphorIcon
}

export interface IconPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  icons?: IconOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  disabled?: boolean
}
