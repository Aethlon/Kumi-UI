import type * as React from "react"

export interface FontOption {
  /** Stable value emitted on selection. */
  value: string
  /** Human label shown beside the preview. */
  label: string
  /** CSS font-family stack (system fonts only). */
  family: string
}

export interface FontPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Visible label for the group. */
  label?: string
  /** Font choices. Defaults to a system-font stack. */
  fonts?: FontOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (value: string) => void
  /** Sample sentence rendered in every face. */
  previewText?: string
  disabled?: boolean
}
