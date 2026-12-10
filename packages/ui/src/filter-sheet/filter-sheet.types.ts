export interface FilterSheetOption {
  id: string
  label: string
  /** Optional count shown as right-aligned telemetry. */
  count?: number
}

export interface FilterSheetGroup {
  id: string
  label: string
  options: FilterSheetOption[]
}

export interface FilterSheetProps {
  /** Filter groups. Defaults to Status / Channel groups. */
  groups?: FilterSheetGroup[]
  /** Committed selected option ids (controlled). */
  value?: string[]
  defaultValue?: string[]
  /** Fires on Apply (and on Clear + Apply) with the committed ids. */
  onValueChange?: (ids: string[]) => void
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  triggerLabel?: string
  title?: string
  description?: string
  applyLabel?: string
  clearLabel?: string
  side?: "top" | "right" | "bottom" | "left"
  id?: string
  className?: string
}
