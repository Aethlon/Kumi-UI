export type SchedulePresetId = "now" | "tomorrow-9am" | "monday-9am" | "custom"

export interface ScheduleSendProps {
  /** Controlled send time. `null` means send now. */
  value?: Date | null
  defaultValue?: Date | null
  onChange?: (date: Date | null, preset: SchedulePresetId) => void
  label?: string
  disabled?: boolean
  className?: string
}
