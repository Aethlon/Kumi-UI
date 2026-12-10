export interface SortMenuOption {
  id: string
  label: string
  /** Short telemetry hint shown at the right edge, e.g. "AZ". */
  meta?: string
}

export type SortDirection = "asc" | "desc"

export interface SortMenuProps {
  /** Sort fields. Defaults to Name / Updated / Size / Priority. */
  options?: SortMenuOption[]
  /** Controlled sort field id. */
  value?: string
  defaultValue?: string
  onValueChange?: (value: string, option: SortMenuOption) => void
  /** Controlled direction (ascending/descending). */
  direction?: SortDirection
  defaultDirection?: SortDirection
  onDirectionChange?: (direction: SortDirection) => void
  /** Visible trigger prefix. Defaults to "Sort". */
  triggerLabel?: string
  align?: "start" | "center" | "end"
  disabled?: boolean
  id?: string
  className?: string
}
