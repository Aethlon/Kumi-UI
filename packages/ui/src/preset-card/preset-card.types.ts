import type * as React from "react"

export interface PresetParameter {
  /** Parameter name shown on the left of a mini row, e.g. "Size". */
  label: string
  /** Parameter value shown in dotmatrix type, e.g. "1024 × 1024". */
  value: string
}

export interface PresetCardProps extends React.HTMLAttributes<HTMLElement> {
  /** Extra content rendered below the parameter rows. */
  children?: React.ReactNode
  /** Preset name shown in the header, e.g. "Portrait soft". */
  name?: string
  /** Short badge label next to the name, e.g. "Portrait". */
  badge?: string
  /** Model identifier shown in the dotmatrix meta line, e.g. "SDXL 1.0". */
  model?: string
  /** Inference steps shown in the dotmatrix meta line. */
  steps?: number
  /** Guidance scale shown in the dotmatrix meta line. */
  guidance?: number | string
  /** Sampler name shown in the dotmatrix meta line, e.g. "DPM++ 2M". */
  sampler?: string
  /** Mini parameter rows rendered in the muted well. */
  parameters?: PresetParameter[]
  /** Controlled applied state. Pair with `onApply`. */
  applied?: boolean
  /** Initial applied state when uncontrolled. Defaults to `false`. */
  defaultApplied?: boolean
  /** Called with the next applied value when the apply button toggles. */
  onApply?: (applied: boolean) => void
  /** Controlled switch state. Pair with `onEnabledChange`. */
  enabled?: boolean
  /** Initial switch state when uncontrolled. Defaults to `true`. */
  defaultEnabled?: boolean
  /** Called with the next value when the switch toggles. */
  onEnabledChange?: (enabled: boolean) => void
  /** Visible label for the switch row. Defaults to "Enabled". */
  toggleLabel?: string
  /** Label for the apply button. Defaults to "Apply". */
  applyLabel?: string
  /** Label shown while applied. Defaults to "Applied". */
  appliedLabel?: string
  /** When provided, a duplicate icon button is rendered. */
  onDuplicate?: () => void
  /** When provided, a delete icon button is rendered. */
  onDelete?: () => void
  /** Disables the apply button, the switch, and the duplicate/delete actions. */
  disabled?: boolean
}
