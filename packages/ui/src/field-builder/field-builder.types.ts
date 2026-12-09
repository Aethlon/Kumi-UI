import type * as React from "react"

/** Control kind a single configured field previews as. */
export type FieldBuilderFieldType = "text" | "email" | "number" | "select" | "toggle"

/** Configuration for the ONE field a `FieldBuilder` edits. */
export interface FieldConfig {
  /** Field label shown above the preview control. */
  label: string
  /** Control kind shown in the preview. */
  type: FieldBuilderFieldType
  /** Placeholder shown in the preview text/select control. Ignored for toggle. */
  placeholder: string
  /** When true the preview shows a required mark and `aria-required`. */
  required: boolean
  /** When true the preview control is disabled. Builder controls stay editable. */
  disabled: boolean
  /** Choices for the preview `<select>`; only edited when `type` is `"select"`. */
  options: string[]
}

export interface FieldBuilderProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "onChange" | "defaultValue"> {
  /** Panel heading. */
  title?: string
  /** Controlled field configuration. Pair with `onChange`. */
  value?: FieldConfig
  /** Initial field configuration merged over the defaults (uncontrolled). */
  defaultValue?: Partial<FieldConfig>
  /** Fired with the full next `FieldConfig` on any edit. */
  onChange?: (next: FieldConfig) => void
  /** Disables every builder control (and the preview). */
  disabled?: boolean
  /** Shows the live preview at the bottom of the panel. Defaults to `true`. */
  showPreview?: boolean
}
