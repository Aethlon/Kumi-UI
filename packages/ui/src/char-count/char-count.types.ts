export interface CharCountProps {
  /** Controlled text. When omitted the field manages its own state. */
  value?: string
  /** Initial text for the uncontrolled field. */
  defaultValue?: string
  /** Called with the next text on every edit. */
  onChange?: (value: string) => void
  /** Character limit shown in the readout. Defaults to 280. */
  maxLength?: number
  /** Ratio of the limit at which the readout turns amber. Defaults to 0.85. */
  warnRatio?: number
  /** Visible label linked to the field. Defaults to "Message". */
  label?: string
  placeholder?: string
  id?: string
  /** When false only the counter + bar render (embed under your own field). */
  showInput?: boolean
  /** Explicit count override for readout-only mode. */
  count?: number
  disabled?: boolean
  className?: string
}
