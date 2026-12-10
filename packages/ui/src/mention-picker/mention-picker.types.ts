import type * as React from "react"

export interface MentionOption {
  id: string
  label: string
  detail?: string
}

export interface MentionPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  label?: string
  options: MentionOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  onMentionSelect?: (mention: MentionOption) => void
  placeholder?: string
  disabled?: boolean
}
