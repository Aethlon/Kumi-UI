import type * as React from "react"

export interface AspectPickerOption {
  id: string
  label: string
  width: number
  height: number
  description?: string
}

export interface AspectPickerProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  options?: AspectPickerOption[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
  disabled?: boolean
}

export const DEFAULT_ASPECT_OPTIONS: AspectPickerOption[] = [
  { id: "1:1", label: "1:1", width: 1, height: 1, description: "Square" },
  { id: "4:3", label: "4:3", width: 4, height: 3, description: "Classic" },
  { id: "3:2", label: "3:2", width: 3, height: 2, description: "Photo" },
  { id: "16:9", label: "16:9", width: 16, height: 9, description: "Widescreen" },
  { id: "9:16", label: "9:16", width: 9, height: 16, description: "Portrait" },
  { id: "3:4", label: "3:4", width: 3, height: 4, description: "Tall" },
]
