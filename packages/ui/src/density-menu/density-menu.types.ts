export type DensityMode = "comfortable" | "compact" | "spacious"

export interface DensityMenuOption {
  id: DensityMode
  label: string
  /** Short telemetry hint shown at the right edge, e.g. "CMP". */
  meta?: string
}

export interface DensityMenuProps {
  options?: DensityMenuOption[]
  value?: DensityMode
  defaultValue?: DensityMode
  onValueChange?: (value: DensityMode, option: DensityMenuOption) => void
  triggerLabel?: string
  align?: "start" | "center" | "end"
  disabled?: boolean
  id?: string
  className?: string
}
